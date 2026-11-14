param([string[]]$Queries, [int]$Limit = 8)
# Read-only inventory of Wikimedia Commons files, reduced to licences without share-alike.
$ProgressPreference = "SilentlyContinue"
$ua = @{ "User-Agent" = "media-licence-inventory/0.1 (research script)" }
foreach ($q in $Queries) {
  "=== $q"
  $u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=$Limit&gsrsearch=" +
    [uri]::EscapeDataString($q + " filetype:bitmap") + "&prop=imageinfo&iiprop=extmetadata|size|mime"
  $done = $false
  foreach ($try in 1..3) {
    try {
      $r = Invoke-RestMethod -Uri $u -Headers $ua -TimeoutSec 30
      if ($r.query) {
        foreach ($p in $r.query.pages.PSObject.Properties.Value) {
          $i = $p.imageinfo[0]; $m = $i.extmetadata; $lic = "" + $m.LicenseShortName.value
          if ($lic -notmatch '^(Public domain|CC0|CC BY \d)' -or $lic -match 'SA' -or $i.width -lt 700) { continue }
          $artist = ($m.Artist.value -replace "<[^>]+>", "" -replace "\s+", " ").Trim()
          if ($artist.Length -gt 34) { $artist = $artist.Substring(0, 34) }
          $date = ($m.DateTimeOriginal.value -replace "<[^>]+>", "" -replace "\s+", " ").Trim()
          if ($date.Length -gt 12) { $date = $date.Substring(0, 12) }
          "  {0} | {1} | {2} | {3} | {4}x{5}" -f $p.title, $lic, $artist, $date, $i.width, $i.height
        }
      }
      $done = $true; break
    } catch { Start-Sleep -Seconds 25 }
  }
  if (-not $done) { "  ERROR" }
  Start-Sleep -Seconds 5
}
