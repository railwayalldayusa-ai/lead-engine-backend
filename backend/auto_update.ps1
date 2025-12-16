$RepoURL = "https://github.com/YOURNAME/YOURREPO/archive/refs/heads/main.zip"
$Out = "update.zip"

while ($true) {
    Invoke-WebRequest -Uri $RepoURL -OutFile $Out

    Expand-Archive -Force -Path $Out -DestinationPath ".\update"

    Copy-Item ".\update\YOURREPO-main\*" ".\scrapers\" -Recurse -Force

    Remove-Item ".\update" -Recurse -Force
    Remove-Item $Out

    Start-Sleep -Seconds 600
}
