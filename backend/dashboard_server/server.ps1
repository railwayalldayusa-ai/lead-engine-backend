Add-Type -AssemblyName "System.Net.Http"

$Agents = @{}
$AESKey = "THIS_IS_A_SECRET_KEY_CHANGE_ME"

# === AES DECRYPTION ===
function Decrypt-Data($cipherText) {
    $cipherBytes = [System.Convert]::FromBase64String($cipherText)
    $key = [System.Text.Encoding]::UTF8.GetBytes($AESKey.PadRight(32).Substring(0,32))
    $aes = [System.Security.Cryptography.Aes]::Create()
    $aes.Mode = "ECB"
    $aes.Padding = "PKCS7"
    $decryptor = $aes.CreateDecryptor($key, $null)
    $plainBytes = $decryptor.TransformFinalBlock($cipherBytes, 0, $cipherBytes.Length)
    return [System.Text.Encoding]::UTF8.GetString($plainBytes)
}

# === START LISTENER ===
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://*:9090/")
$listener.Start()
Write-Host "MASTER ONLINE :: Listening on port 9090"

function Json($obj) {
    return ($obj | ConvertTo-Json -Depth 10)
}

# === COMMAND API ===
function Command-Restart($agentId) {
    return @{ 
        action = "restart"
        pid    = $Agents[$agentId].pid
    }
}

function Command-Kill($agentId) {
    return @{
        action = "kill"
        pid    = $Agents[$agentId].pid
    }
}

function Command-Update($agentId) {
    return @{
        action = "update"
    }
}

# === MAIN LOOP ===
while ($true) {
    $context = $listener.GetContext()
    $req = $context.Request
    $res = $context.Response
    $path = $req.Url.AbsolutePath

    # === Agent heartbeat / metrics ===
    if ($path -eq "/heartbeat") {
        $body = New-Object System.IO.StreamReader($req.InputStream)
        $json = $body.ReadToEnd() | ConvertFrom-Json

        # Decrypt the agent metrics
        $decrypted = Decrypt-Data $json.data
        $data = $decrypted | ConvertFrom-Json

        $agentId = $data.agent_id

        # Store agent information
        $Agents[$agentId] = @{
            id        = $agentId
            cpu       = [int]$data.cpu
            ram       = [int]$data.ram
            pid       = $data.pid
            scraper   = $data.scraper
            status    = $data.status
            last_seen = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        }

        # Check if we need to send a command back
        $responseObj = @{}
        if ($Agents[$agentId].cpu -gt 90) {
            Write-Host "WARNING: $agentId CPU high. Sending restart command."
            $responseObj.command = Command-Restart $agentId
        }

        $responseJson = Json $responseObj
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($responseJson)
        $res.OutputStream.Write($bytes,0,$bytes.Length)
        $res.Close()
        continue
    }

    # === Return all agents ===
    if ($path -eq "/agents") {
        $json = Json $Agents
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
        $res.OutputStream.Write($bytes,0,$bytes.Length)
        $res.Close()
        continue
    }

    # === REST API: remote commands ===
    if ($path -eq "/restart") {
        $agentId = $req.QueryString["id"]
        $resp = Json @{ command = Command-Restart $agentId }
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($resp)
        $res.OutputStream.Write($bytes,0,$bytes.Length)
        $res.Close()
        continue
    }

    if ($path -eq "/kill") {
        $agentId = $req.QueryString["id"]
        $resp = Json @{ command = Command-Kill $agentId }
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($resp)
        $res.OutputStream.Write($bytes,0,$bytes.Length)
        $res.Close()
        continue
    }

    if ($path -eq "/update") {
        $agentId = $req.QueryString["id"]
        $resp = Json @{ command = Command-Update $agentId }
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($resp)
        $res.OutputStream.Write($bytes,0,$bytes.Length)
        $res.Close()
        continue
    }

    # === Serve dashboard files ===
    $filePath = ".\dashboard_server\public\index.html"
    if ($path -ne "/") {
        $filePath = ".\dashboard_server\public" + $path
    }

    if (Test-Path $filePath) {
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $res.OutputStream.Write($bytes,0,$bytes.Length)
    }

    $res.Close()
}
