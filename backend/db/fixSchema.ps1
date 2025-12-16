# fixSchema.ps1
# -----------------------------------------------------
# Safely executes Node.js schema patch inside Base64 to
# avoid PowerShell string parsing issues.
# -----------------------------------------------------

Write-Host "🔧 Starting DB schema fix..." -ForegroundColor Cyan

# Node.js script (Base64 encoded)
$nodeScriptBase64 = @"
Y29uc3Qgc3FsaXRlMyA9IHJlcXVpcmUoJ3NxbGl0ZTInKS52ZXJib3NlKCk7Cgpjb25zdCBkYiA9IG5ldyBzcWxpdGUzLkRhdGFiYXNlKCcuL2JhY2tlbmQvZGIvbGVhZHMuZGInKTsKCmNvbnN0IGNvbHVtbnMgPSBbCiAgImNpdHkgVEVYVCIsCiAgInN0YXRlIFRFWFQiLAogICJrZXl3b3JkIFRFWFQiLAogICJkZXNjcmlwdGlvbiBURVhUIiwKICAiY29udGFjdF9lbWFpbCBURVhUIiwKICAicGhvbmUgVEVYVCIsCiAgInNvdXJjZSBURVhUIgpdOwoKZnVuY3Rpb24gYWRkQ29sdW1uKGNvbCkgewogIHJldHVybiBuZXcgUHJvbWlzZShyZXNvbHZlID0+IHsKICAgIGRiLnJ1biggIkFMVEVSIFRBQkxFIGxlYWRzIEFERCBDT0xVTU4gIiArIGNvbCwgW10sIGVyciA9PiB7CiAgICAgIGlmIChlcnImJiAhZXJyLm1lc3NhZ2UuaW5jbHVkZXMoImR1cGxpY2F0ZSBjb2x1bW4iKSkgewogICAgICAgIGNvbnNvbGUubG9nKGAqIEVSUk9SIGFkZGluZyAke2NvbH1gLCBlcnIubWVzc2FnZSk7CiAgICAgIH0gZWxzZSB7CiAgICAgICAgY29uc29sZS5sb2coIGAqIE9LOiAke2NvbH1gKTsKICAgICAgfQogICAgICByZXNvbHZlKCk7CiAgICB9KTsKICB9KTsKfQoKKGFzeW5jICgpID0+IHsKICBjb25zb2xlLmxvZygi4oCmIEFwcGx5aW5nIGNvbHVtbiBwYXRjaGVzLi4uIik7CiAgZm9yIChjb25zdCBjb2wgb2YgY29sdW1ucykgewogICAgYXdhaXQgYWRkQ29sdW1uKGNvbCk7CiAgfQogIGNvbnNvbGUubG9nKCLigKcgU2NoZW1hIGZpeCBjb21wbGV0ZSEiKTsKICBkYi5jbG9zZSgpOwp9KSgpOwo=
"@

# Decode Base64 → UTF8 string
$nodeScript = [System.Text.Encoding]::UTF8.GetString(
    [System.Convert]::FromBase64String($nodeScriptBase64)
)

# Execute the decoded Node.js script
node -e $nodeScript
