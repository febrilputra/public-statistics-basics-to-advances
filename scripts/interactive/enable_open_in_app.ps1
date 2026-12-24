# Run once on Windows: makes the "Open in PDF app" buttons of the interactive pages work.
# It registers the link type statistics-notes: for the current user only. No administrator rights needed.
# Run it again if you move the repository. Undo with: enable_open_in_app.ps1 -Remove
param([switch]$Remove)
$key = 'HKCU:\Software\Classes\statistics-notes'
if ($Remove) {
    if (Test-Path $key) { Remove-Item $key -Recurse }
    'Removed. The "Open in PDF app" buttons are off.'
    return
}
$script = Join-Path $PSScriptRoot 'open_pdf.ps1'
New-Item "$key\shell\open\command" -Force | Out-Null
Set-ItemProperty $key -Name '(default)' -Value 'URL:Statistics notes'
Set-ItemProperty $key -Name 'URL Protocol' -Value ''
Set-ItemProperty "$key\shell\open\command" -Name '(default)' -Value "powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$script`" `"%1`""
'Done. The "Open in PDF app" buttons now open PDFs in your default PDF app.'
