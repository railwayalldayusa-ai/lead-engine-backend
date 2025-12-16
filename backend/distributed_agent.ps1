$AgentID = $env:COMPUTERNAME
$Master  = "http://192.168.1.50:9090/heartbeat"

# === SETTINGS ===
$ScraperPath = "C:\projects\lead-engine\backend\scrapers\run_scraper.ps1"
$LocalLog    = ".\agent.log"
$AESKey      = "THIS_IS_A_SECRET_KEY_CHANGE_ME"

# === ENCRYPTION ===
function Encrypt-Data($text) {
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($text)
    $key   = [System.Text.Encoding]::UTF8.GetBytes($AESKey.PadRight(32).Substring(0,32))
    $aes   = [System.Security.Cryptography.Aes]::Create()
    $aes.Mode    = "ECB"
    $aes.Padding = "PKCS7"
    $encryptor   = $aes.CreateEncryptor($key, $null)
    $cipherBytes = $encryptor.TransformFinalBlock($bytes, 0, $bytes.Length)
    return [System.Convert]::ToBase64String($cipherBytes)
}

function Log($msg) {
    Add-Content -Path $LocalLog -Value "$(Get-Date) $msg"
}

# === SCRAPER WATCHDOG ===
function Ensure-Scraper {
    $proc = Get-Process -Name "pwsh" -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $ScraperPath }
    if ($proc) {
        return $proc.Id
    }

    Log "Scraper not running. Restarting..."
    $start = Start-Process powershell -ArgumentList "-File `"$ScraperPath`"" -PassThru -WindowStyle Hidden
    return $start.Id
}

# === REMOTE COMMANDS ===
function Handle-Command($cmd) {
    switch ($cmd.action) {
        "restart" {
            Log "Remote: Restart command received."
            Stop-Process -Id $cmd.pid -Force -ErrorAction SilentlyContinue
        }
        "update" {
            Log "Remote: Update command received."
            & ".\update_scraper.ps1"
        }
        "kill" {
            Log "Remote: Kill command received."
            Stop-Process -Id $cmd.pid -Force -ErrorAction SilentlyContinue
        }
    }
}

# === METRICS ===
function Agent-Metrics {
    return @{
        agent_id = $AgentID
        time     = (Get-Date).ToString()
        cpu      = (Get-Counter '\Processor(_Total)\% Processor Time').CounterSamples[0].CookedValue
        ram      = [math]::Round((Get-Counter '\Memory\Available MBytes').CounterSamples[0].CookedValue)
        scraper  = "lead-engine"
        pid      = $global:ScraperPID
        status   = "online"
    }
}

# === MAIN LOOP ===
while ($true) {
    try {
        # Watchdog scraper
        $global:ScraperPID = Ensure-Scraper

        $payload = Agent-Metrics | ConvertTo-Json
        $encrypted = Encrypt-Data $payload

        $body = @{
            agent_id = $AgentID
            data     = $encrypted
        } | ConvertTo-Json

        $response = Invoke-RestMethod -Uri $Master -Method Post -Body $body -ContentType "application/json"

        if ($response.command) {
            Handle-Command $response.command
        }

    } catch {
        Log "ERROR: $($_.Exception.Message)"
    }

    Start-Sleep -Seconds 5
}
