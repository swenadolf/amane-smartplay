# Amane Win10 External Player Launcher (0 MB resident RAM)
param([string]$Uri)

# Custom player paths (portable/green editions supported). First existing one wins.
$CustomPaths = @(
    "D:\PotPlayer\PotPlayerMini64.exe",
    "C:\Program Files\DAUM\PotPlayer\PotPlayerMini64.exe",
    "C:\Program Files (x86)\DAUM\PotPlayer\PotPlayerMini.exe",
    "D:\mpv\mpv.exe",
    "C:\Program Files\mpv\mpv.exe",
    "C:\Program Files\VideoLAN\VLC\vlc.exe",
    "C:\Program Files (x86)\VideoLAN\VLC\vlc.exe"
)

if (-not $Uri) { exit 1 }

# Parse amaneplay://play?path=... or amaneplay://play?url=...
$target = $null
try {
    $parsed = [System.Uri]$Uri
    $query = $parsed.Query.TrimStart("?")
    foreach ($pair in $query -split "&") {
        $kv = $pair -split "=", 2
        if ($kv.Length -eq 2) {
            $k = [System.Uri]::UnescapeDataString($kv[0]).ToLowerInvariant()
            $v = [System.Uri]::UnescapeDataString($kv[1])
            if ($k -eq "path" -or $k -eq "url") {
                $target = $v
                break
            }
        }
    }
} catch {
    exit 1
}

if (-not $target) { exit 1 }

# Find player executable
$player = $null
foreach ($p in $CustomPaths) {
    if (Test-Path -LiteralPath $p) {
        $player = $p
        break
    }
}
if (-not $player) {
    exit 2
}

# Launch player detached and exit immediately
Start-Process -FilePath $player -ArgumentList @("`"$target`"") | Out-Null
exit 0
