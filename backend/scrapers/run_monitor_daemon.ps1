while ($true) {
    powershell -ExecutionPolicy Bypass -File ".\monitor_scrapers.ps1"
    Start-Sleep -Seconds 60
}
