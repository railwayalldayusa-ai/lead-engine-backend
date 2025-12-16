$RepoURL = "https://github.com/YOURNAME/lead-engine/archive/refs/heads/main.zip"

Invoke-WebRequest -Uri $RepoURL -OutFile "update.zip"

Expand-Archive -Force -Path "update.zip" -DestinationPath ".\tmp_update"

Copy-Item ".\tmp_update\lead-engine-main\scrapers\*" ".\" -Recurse -Force

Remove-Item ".\tmp_update" -Recurse -Force
Remove-Item "update.zip"
