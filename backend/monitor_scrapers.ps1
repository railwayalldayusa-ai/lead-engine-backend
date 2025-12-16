$ConfigFile = ".\scrapers.conf"
$LogDir     = ".\logs"
$StatsDir   = ".\stats"

New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
New-Item -ItemType Directory -Force -Path $StatsDir | Out-Null

$MonitorLog = "$LogDir\monitor.log"

# SETTINGS
$MaxCPU = 85      # % threshold
$MaxMemory = 500  # MB threshold
$MaxRestartsPerHour = 10

function Timestamp {
    Get-Date -Format "yyyy-MM-dd HH:mm:ss"
}

function Log($msg) {
    "$($(Timestamp)) $msg" | Tee-Object -Append -FilePath $MonitorLog
}

function Alert($msg) {
    & ".\discord_alert.ps1" -Message $msg
}

function Init-Stats($name) {
    $file = "$StatsDir\$name.stats"
    if (-not (Test-Path $file)) {
        @"
uptime_seconds=0
restart_count=0
last_start=$(Timestamp)
last_error=none
restart_window=0
"@ | Set-Content $file
    }
}

function Get-Stat($name, $key) {
    (Get-Content "$StatsDir\$name.stats" | Where-Object { $_ -like "$key=*" }).Split("=")[1]
}

function Set-Stat($name, $key, $value) {
    (Get-Content "$StatsDir\$name.stats") `
    -replace ("^$key=.*"), "$key=$value" `
    | Set-Content "$StatsDir\$name.stats"
}

function Watchdog-Check($taskPid) {
    $proc = Get-Process -Id $taskPid -ErrorAction SilentlyContinue
    if (-not $proc) { return "dead" }

    $cpu = $proc.CPU
    $mem = [math]::Round($proc.WorkingSet64 / 1MB, 2)

    if ($mem -gt $MaxMemory) { return "high_memory" }
    if ($proc.CPU -gt $MaxCPU) { return "high_cpu" }

    return "ok"
}

function Backoff($name) {
    $count = Get-Stat $name "restart_window"
    if ($count -gt $MaxRestartsPerHour) {
        Log "[BACKOFF] $name restarting too often, delaying 5 minutes..."
        Start-Sleep -Seconds 300
    }
}

function Monitor-Task($name, $cmd) {
    Init-Stats $name

    $pidFile   = "$LogDir\$name.pid"
    $outLog    = "$LogDir\$name.out.log"
    $errLog    = "$LogDir\$name.err.log"

    $taskPid = $null
    if (Test-Path $pidFile) {
        $taskPid = Get-Content $pidFile
    }

    # Validate PID
    if ($taskPid -and $taskPid -match "^\d+$") {
        $state = Watchdog-Check $taskPid

        if ($state -eq "ok") {
            $uptime = Get-Stat $name "uptime_seconds"
            Set-Stat $name "uptime_seconds" ($uptime + 60)
            return
        }

        if ($state -eq "high_memory" -or $state -eq "high_cpu") {
            Log "[WATCHDOG] $name exceeded limits ($state). Restarting..."
            Alert "**$name exceeded limits ($state). Restarting...**"
        }
    }

    # Restart logic
    Log "[WARN] $name is not running or unhealthy. Restarting..."
    Alert "**$name crashed or stopped. Restarting now!**"

    Backoff $name

    Set-Stat $name "last_error" (Timestamp)

    $rest = Get-Stat $name "restart_count"
    Set-Stat $name "restart_count" ($rest + 1)

    $window = Get-Stat $name "restart_window"
    Set-Stat $name "restart_window" ($window + 1)

    $process = Start-Process powershell `
        -ArgumentList "-Command $cmd" `
        -PassThru `
        -WindowStyle Hidden `
        -RedirectStandardOutput $outLog `
        -RedirectStandardError  $errLog

    $process.Id | Set-Content $pidFile

    Set-Stat $name "last_start" (Timestamp)
    Log "[INFO] Restarted $name with PID $($process.Id)"
}

Get-Content $ConfigFile | ForEach-Object {
    if ($_ -match "^\s*$" -or $_ -match "^#") { return }
    $parts = $_.Split("|")
    Monitor-Task $parts[0].Trim() $parts[1].Trim()
}
