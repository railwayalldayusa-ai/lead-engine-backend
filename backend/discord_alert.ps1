param(
    [string]$Message
)

$Webhook = "<PUT YOUR DISCORD WEBHOOK HERE>"

$payload = @{
    "content" = $Message
} | ConvertTo-Json

Invoke-RestMethod -Uri $Webhook -Body $payload -Method Post -ContentType "application/json" | Out-Null
