' Amane Win10 External Player Launcher (0 MB resident, 0 console window flash)
Option Explicit

Dim args, uri, qPos, query, pairs, p, kv, k, v, target, player, shell, fso, i
Dim players(6)
players(0) = "D:\PotPlayer\PotPlayerMini64.exe"
players(1) = "C:\Program Files\DAUM\PotPlayer\PotPlayerMini64.exe"
players(2) = "C:\Program Files (x86)\DAUM\PotPlayer\PotPlayerMini.exe"
players(3) = "D:\mpv\mpv.exe"
players(4) = "C:\Program Files\mpv\mpv.exe"
players(5) = "C:\Program Files\VideoLAN\VLC\vlc.exe"
players(6) = "C:\Program Files (x86)\VideoLAN\VLC\vlc.exe"

Set args = WScript.Arguments
If args.Count < 1 Then WScript.Quit 1
uri = args(0)

qPos = InStr(uri, "?")
If qPos = 0 Then WScript.Quit 1
query = Mid(uri, qPos + 1)

target = ""
pairs = Split(query, "&")
For Each p In pairs
  kv = Split(p, "=", 2)
  If UBound(kv) = 1 Then
    k = LCase(UrlDecode(kv(0)))
    If k = "path" Or k = "url" Then
      target = UrlDecode(kv(1))
      Exit For
    End If
  End If
Next

If target = "" Then WScript.Quit 1

Set fso = CreateObject("Scripting.FileSystemObject")
player = ""
For i = 0 To UBound(players)
  If fso.FileExists(players(i)) Then
    player = players(i)
    Exit For
  End If
Next

If player = "" Then WScript.Quit 2

Set shell = CreateObject("WScript.Shell")
shell.Run """" & player & """ """ & target & """", 1, False

Function UrlDecode(str)
  Dim oDoc, oEl
  On Error Resume Next
  Dim s
  s = Replace(str, "+", " ")
  Dim res, idx, hexStr, ch, code, bytes(), bLen, j
  ' Decode UTF-8 percent-encoding via ADODB.Stream for full Chinese/Japanese path support
  Dim re, matches, m, outArr(), n
  s = Replace(str, "+", "%20")
  Dim stream
  Set stream = CreateObject("ADODB.Stream")
  stream.Type = 2 ' adTypeText
  stream.Charset = "iso-8859-1"
  stream.Open
  idx = 1
  Dim raw
  raw = ""
  Do While idx <= Len(s)
    ch = Mid(s, idx, 1)
    If ch = "%" And idx + 2 <= Len(s) Then
      hexStr = Mid(s, idx + 1, 2)
      If IsNumeric("&H" & hexStr) Then
        code = CInt("&H" & hexStr)
        raw = raw & Chr(code)
        idx = idx + 3
      Else
        raw = raw & ch
        idx = idx + 1
      End If
    Else
      raw = raw & ch
      idx = idx + 1
    End If
  Loop
  stream.WriteText raw
  stream.Position = 0
  stream.Charset = "utf-8"
  UrlDecode = stream.ReadText
  stream.Close
End Function
