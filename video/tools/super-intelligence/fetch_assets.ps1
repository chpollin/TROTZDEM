# Pattern used for the images of Super Intelligence. The list below is the last batch; the earlier
# batches ran with the same steps and other titles. source-manifest.json is the record of what was fetched.
# Fetch further Wikimedia Commons files with their licence record and append them to the manifest.
$ProgressPreference = "SilentlyContinue"
$ua = @{ "User-Agent" = "media-licence-inventory/0.1 (research script)" }
$d = (Resolve-Path (Join-Path $PSScriptRoot "..\..\super-intelligence")).Path
Set-Location "$d\assets"
$want = [ordered]@{
  "udf.jpg"       = "File:Hubble ultra deep field.jpg"
  "saturn.jpg"    = "File:Saturn during Equinox.jpg"
  "iss.jpg"       = "File:International Space Station after undocking of STS-132.jpg"
  "obama.jpg"     = "File:Crowd at National Mall for Obama inauguration 1-20-09 hires 090120-F-6184M-007a.jpg"
  "iphones.jpg"   = "File:Original iPhone - iPhone 3G - iPhone 4 - Flickr - Yutaka Tsutano.jpg"
  "racks.jpg"     = "File:Rear of rack at NERSC data center - closeup.jpg"
  "curiosity.jpg" = "File:PIA16239 High-Resolution Self-Portrait by Curiosity Rover Arm Camera.jpg"
  "selfie.jpg"    = "File:Barack Obama and Joe Biden selfie - 2014.jpg"
  "falcon.jpg"    = "File:Falcon 9 first stage at LZ-1(two).jpg"
  "vr.jpg"        = "File:ISS-50 Shane Kimbrough uses a virtual reality headset in the Destiny lab.jpg"
  "waymo.jpg"     = "File:Waymo self-driving car in Tempe (27157186017).jpg"
  "blackhole.jpg" = "File:Black hole - Messier 87 crop max res.jpg"
  "strike.jpg"    = "File:3rd Global Climate Strike Berlin FridaysForFuture demonstration view from stage 50.jpg"
  "virus.jpg"     = "File:SARS-CoV-2 (CDC-23312).png"
  "webb.jpg"      = "File:Pillars of Creation (NIRCam Image).jpg"
  "frontier.jpg"  = "File:Frontier supercomputer (20).jpg"
  "robot.jpg"     = "File:Valkyrie-robot-3.jpg"
  "waymo2.jpg"    = "File:Waymo Self-Driving Car (54983869212).jpg"
  "earth.jpg"     = "File:The Blue Marble (remastered).jpg"
  "sunrise.jpg"   = "File:Iss072e143829 (Nov 2, 2024) -- The first rays of an orbital sunrise display pink and blue hues in Earth's atmosphere as the International Space Station orbited 257 miles above Austria.jpg"
  "sun.jpg"       = "File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg"
}
$c = { param($v) (("" + $v) -replace "<[^>]+>", "" -replace "\s+", " ").Trim() }
$m = @(Get-Content ..\source-manifest.json -Raw -Encoding UTF8 | ConvertFrom-Json)
foreach ($n in $want.Keys) {
  $t = $want[$n]
  $ok = $false
  foreach ($try in 1..3) {
    try {
      $r = Invoke-RestMethod -Uri ("https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=" + [uri]::EscapeDataString($t) + "&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1600") -Headers $ua -TimeoutSec 30
      $i = ($r.query.pages.PSObject.Properties.Value | Select-Object -First 1).imageinfo
      if (-not $i) { "MISSING $t"; $ok = $true; break }
      $i = $i[0]
      $src = if ($i.width -le 1600) { $i.url } else { $i.thumburl }
      Start-Sleep -Seconds 4
      Invoke-WebRequest -Uri $src -Headers $ua -OutFile "raw_$n" -TimeoutSec 120
      ffmpeg -v error -y -i "raw_$n" -vf "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))'" -q:v 4 $n
      Remove-Item "raw_$n"
      $x = $i.extmetadata
      $m += [pscustomobject]@{ file = "assets/$n"; title = $t; page = $i.descriptionurl; downloaded = $src
        licence = $x.LicenseShortName.value; licenceUrl = $x.LicenseUrl.value; author = (& $c $x.Artist.value); credit = (& $c $x.Credit.value)
        date = (& $c $x.DateTimeOriginal.value); description = (& $c $x.ImageDescription.value); usage = (& $c $x.UsageTerms.value)
        restrictions = (& $c $x.Restrictions.value); original = "$($i.width)x$($i.height)"
        note = "Stored at reduced size; the hash is of the stored file."; bytes = (Get-Item $n).Length; sha256 = (Get-FileHash $n -Algorithm SHA256).Hash }
      $desc = (& $c $x.ImageDescription.value); $au = (& $c $x.Artist.value); $dt = (& $c $x.DateTimeOriginal.value)
      "{0} | {1} | {2} | {3} | {4}" -f $n, $x.LicenseShortName.value, $au.Substring(0, [Math]::Min(40, $au.Length)), $dt.Substring(0, [Math]::Min(22, $dt.Length)), (ffprobe -v error -show_entries stream=width,height -of csv=p=0 $n)
      "    " + $desc.Substring(0, [Math]::Min(150, $desc.Length))
      $ok = $true; break
    } catch { Start-Sleep -Seconds 25 }
  }
  if (-not $ok) { "ERROR $t" }
  Start-Sleep -Seconds 4
}
[IO.File]::WriteAllText("$d\source-manifest.json", ($m | ConvertTo-Json -Depth 4), (New-Object Text.UTF8Encoding $false))
"manifest entries: " + $m.Count
