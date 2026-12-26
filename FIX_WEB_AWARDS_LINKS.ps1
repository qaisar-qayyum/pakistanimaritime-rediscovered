param([string]$Repo = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
try {
  $repoRoot = (Resolve-Path -LiteralPath $Repo).Path
  if (-not (Test-Path -LiteralPath (Join-Path $repoRoot '.git'))) { throw 'Not a Git repository folder: open the repository in Explorer and run this from its main folder.' }
  $encoding = [System.Text.Encoding]::GetEncoding(28591)
  $backupRoot = Join-Path ([Environment]::GetFolderPath('Desktop')) ('PakistaniMaritime_Awards_Backup_' + (Get-Date -Format 'yyyyMMdd_HHmmss'))
  $changedFiles = 0; $changedLinks = 0
  $files = Get-ChildItem -LiteralPath $repoRoot -Recurse -File | Where-Object { $_.Extension -in @('.htm','.html') -and $_.FullName -notmatch '[\\/]\.git[\\/]' }
  foreach ($file in $files) {
    $relative = $file.FullName.Substring($repoRoot.Length).TrimStart([char]92,[char]'/')
    $depth = ($relative.ToCharArray() | Where-Object { $_ -eq [char]92 -or $_ -eq [char]'/' } | Measure-Object).Count
    $target = ('../' * $depth) + 'webawards/winaward.htm'
    $raw = [System.IO.File]::ReadAllBytes($file.FullName)
    $source = $encoding.GetString($raw)
    $n = 0
    $updated = [regex]::Replace($source, '(?is)<a\b[^>]*>.*?</a>', [System.Text.RegularExpressions.MatchEvaluator]{ param($m)
      $anchor = $m.Value
      $plainText = [regex]::Replace($anchor,'<[^>]*>',' ')
      $plainText = [System.Net.WebUtility]::HtmlDecode($plainText)
      if ($plainText -notmatch '(?i)\bweb\s*awards\b|\bweb\s*site\s*awards\s*programme\b') { return $anchor }
      if ($plainText -match '(?i)\bawards\s*(won|earned)\b') { return $anchor }
      $newAnchor = ([regex]::new('(?i)(\bhref\s*=\s*)(["'']?)(?:((?:\.\./)*|/)?awards\.htm)(["'']?)')).Replace($anchor, [System.Text.RegularExpressions.MatchEvaluator]{param($link)
        $quote = $link.Groups[2].Value
        if ($quote -eq '') { $quote='"' }
        return $link.Groups[1].Value + $quote + $target + $quote
      }, 1)
      if ($newAnchor -cne $anchor) { $script:n++ }
      return $newAnchor
    })
    if ($updated -cne $source) {
      $dest=Join-Path $backupRoot $relative
      [System.IO.Directory]::CreateDirectory([System.IO.Path]::GetDirectoryName($dest)) | Out-Null
      [System.IO.File]::WriteAllBytes($dest,$raw)
      [System.IO.File]::WriteAllBytes($file.FullName,$encoding.GetBytes($updated))
      $changedFiles++; $changedLinks += $n
    }
  }
  Write-Host "Updated $changedLinks Web Awards links in $changedFiles files." -ForegroundColor Green
  if ($changedFiles -gt 0) { Write-Host "Backups saved outside repository: $backupRoot" }
  Write-Host 'Next: check Changes in GitHub Desktop, commit, and Push origin.'
} catch { Write-Host "ERROR: $_" -ForegroundColor Red; exit 1 }
