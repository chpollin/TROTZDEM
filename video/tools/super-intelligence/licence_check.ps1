# Read the wikitext of every Commons file page named in the manifest and list the
# licence and review templates it carries, so the API's licence field can be
# compared with what the page itself states.
$ProgressPreference = "SilentlyContinue"
$ua = @{ "User-Agent" = "media-licence-inventory/0.1 (research script)" }
$manifest = Join-Path $PSScriptRoot "..\..\super-intelligence\source-manifest.json"
$m = Get-Content $manifest -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($e in $m) {
  $u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=revisions&rvprop=content&rvslots=main&titles=" + [uri]::EscapeDataString($e.title)
  $text = $null
  foreach ($try in 1..3) {
    try {
      $r = Invoke-RestMethod -Uri $u -Headers $ua -TimeoutSec 30
      $text = ($r.query.pages.PSObject.Properties.Value | Select-Object -First 1).revisions[0].slots.main.'*'
      break
    } catch { Start-Sleep -Seconds 25 }
  }
  if (-not $text) { "{0} | {1} | PAGE NOT READ" -f $e.file, $e.licence; Start-Sleep -Seconds 4; continue }
  $tpl = [regex]::Matches($text, '\{\{\s*((?:PD|Cc|CC|cc|Flickrreview|FlickreviewR|LicenseReview|License review|Personality rights|Trademark|Self|self|ESO|NASA|Attribution|Extracted from|Copyrighted free use|Custom license marker)[^|}\n]*)') |
    ForEach-Object { $_.Groups[1].Value.Trim() } | Select-Object -Unique
  "{0} | API: {1} | page: {2}" -f $e.file, $e.licence, (($tpl | Select-Object -First 8) -join "; ")
  Start-Sleep -Seconds 4
}
