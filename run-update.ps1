# Thaghra daily refresh: newest exploited CVEs into data\cves.json, then the full CVE index.
# Registered in Windows Task Scheduler as "Thaghra daily update".
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$log = Join-Path $root 'data\update.log'
$python = Join-Path $env:USERPROFILE 'scoop\apps\python\current\python.exe'
if (-not (Test-Path $python)) { $python = 'python' }
Set-Location $root
$stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
$out = & $python (Join-Path $root 'tools\fetch.py') 40 2>&1 | Select-Object -Last 3
$code = $LASTEXITCODE
"$stamp exit=$code $($out -join ' | ')" | Out-File -FilePath $log -Append -Encoding utf8
# public exploit references
& $python (Join-Path $root 'tools\exploits.py') 2>&1 | Out-Null
# full repository index: the current year every day, plus last year during January
$years = @((Get-Date).Year)
if ((Get-Date).Month -eq 1) { $years += (Get-Date).Year - 1 }
$out2 = & $python (Join-Path $root 'tools\build_index.py') @years 2>&1 | Select-Object -Last 2
$code2 = $LASTEXITCODE
"$stamp index exit=$code2 $($out2 -join ' | ')" | Out-File -FilePath $log -Append -Encoding utf8
if ($code -eq 0) { $code = $code2 }
# keep the log short
$lines = Get-Content $log -Tail 200
$lines | Out-File -FilePath $log -Encoding utf8
exit $code
