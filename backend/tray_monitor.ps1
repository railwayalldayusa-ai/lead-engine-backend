Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$notify = New-Object System.Windows.Forms.NotifyIcon
$notify.Icon = [System.Drawing.SystemIcons]::Information
$notify.Visible = $true

while ($true) {
    try {
        $agents = Invoke-RestMethod -Uri "http://localhost:9090/agents"

        if ($agents.Count -eq 0) {
            $notify.Icon = [System.Drawing.SystemIcons]::Error
            $notify.Text = "NO AGENTS ONLINE"
        } else {
            $notify.Icon = [System.Drawing.SystemIcons]::Information
            $notify.Text = "Agents online: $($agents.Count)"
        }
    } catch {
        $notify.Icon = [System.Drawing.SystemIcons]::Error
        $notify.Text = "Dashboard Offline"
    }

    Start-Sleep -Seconds 3
}
