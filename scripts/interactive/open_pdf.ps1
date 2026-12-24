# Opens a lesson, chapter or notes PDF of this repository in the default PDF app.
# Windows calls this for links such as statistics-notes:01_introduction_to_statistics/detailed_course/1-1-introduction_to_statistics.pdf
# Only NN_folder/short_course/name.pdf and NN_folder/detailed_course/name.pdf inside this repository is accepted; anything else is ignored.
# A notes file (0-4b-notes_x.pdf) that does not exist yet is first made from notes_template.pdf,
# if its lesson in the same folder (0-4-x.pdf) exists. An existing file is never overwritten.
# -Check prints the path instead of opening the file.
param([string]$Url, [switch]$Check)
if ($Url -notmatch '\Astatistics-notes:([0-9A-Za-z_-]+)/(short_course|detailed_course)/([0-9A-Za-z_-]+\.pdf)\z') { exit 1 }
$name = $Matches[3]
$folder = Join-Path (Split-Path (Split-Path $PSScriptRoot)) (Join-Path $Matches[1] $Matches[2])
$file = Join-Path $folder $name
if (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
    if ($name -notmatch '\A(\d+-\d+)b-notes_([0-9A-Za-z_-]+\.pdf)\z') { exit 1 }
    if (-not (Test-Path -LiteralPath (Join-Path $folder "$($Matches[1])-$($Matches[2])") -PathType Leaf)) { exit 1 }
    [IO.File]::Copy((Join-Path $PSScriptRoot 'notes_template.pdf'), $file, $false)
}
if ($Check) { $file } else { Invoke-Item -LiteralPath $file }
