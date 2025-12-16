$ConfigFile = ".\scrapers.conf"
$LogDir     = ".\logs"
$StatsDir   = ".\stats"

New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
New-Item -ItemType Directory -Force -Path $StatsDir | Out-Null

$MonitorLog = "$LogDir\monitor.log"

function Timestamp {
    Get-Date -Format "yyyy-MM-dd HH:mm:ss"
}

function Log($msg) {
    "$($(Timestamp)) $msg" | Tee-Object -Append -FilePath $MonitorLog
}

function Init-Stats($name) {
    $file = "$StatsDir\$name.stats"
    if (-not (Test-Path $file)) {
        @"
uptime_seconds=0
restart_count=0
last_start=$(Timestamp)
last_error=none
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

function Monitor-Task($name, $cmd) {
    Init-Stats $name

    $pidFile   = "$LogDir\$name.pid"
    $outLog    = "$LogDir\$name.out.log"
    $errLog    = "$LogDir\$name.err.log"

    $taskPid = $null
    if (Test-Path $pidFile) {
        $taskPid = Get-Content $pidFile
    }

    # FIX: Only check PID if valid
    if ($taskPid -and $taskPid -match '^\d+$') {
        if (Get-Process -Id $taskPid -ErrorAction SilentlyContinue) {
            $uptime = Get-Stat $name "uptime_seconds"
            Set-Stat $name "uptime_seconds" ($uptime + 60)
            return
        }
    }

    # If we reach here, process not running
    Log "[WARN] $name is not running. Restarting..."
    Set-Stat $name "last_error" (Timestamp)

    $restarts = Get-Stat $name "restart_count"
    Set-Stat $name "restart_count" ($restarts + 1)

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
