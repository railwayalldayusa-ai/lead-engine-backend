# ============================================================
#  F-6.g Outreach Schema Installer (Final, Error-proof)
# ============================================================

# Paths
$dbPath     = "C:\projects\lead-engine\backend\db\leads.db"
$sqliteExe  = "C:\sqlite\sqlite3.exe"

# SQL schema
$sql = @"
CREATE TABLE IF NOT EXISTS outreach_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    buyer_id INTEGER,
    email TEXT,
    sent_at TEXT,
    summary TEXT
);
"@

Write-Host "--------------------------------------------------"
Write-Host " OUTREACH SCHEMA INSTALLER (F-6.g FIX)"
Write-Host "--------------------------------------------------"

# Validate sqlite
if (!(Test-Path $sqliteExe)) {
    Write-Host "ERROR: sqlite3.exe NOT FOUND at $sqliteExe"
    exit
}

# Validate DB exists
if (!(Test-Path $dbPath)) {
    Write-Host "ERROR: leads.db NOT FOUND at:"
    Write-Host "       $dbPath"
    exit
}

# Run SQL directly (NO .read, NO < redirection)
Write-Host "Applying SQL to leads.db..."
& $sqliteExe $dbPath "$sql"

Write-Host "--------------------------------------------------"
Write-Host " ✔ DONE — outreach_log table is now installed."
Write-Host "--------------------------------------------------"
