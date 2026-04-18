Set WshShell = CreateObject("WScript.Shell")
strPath = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)

' Run npm secretly in the background (0 means hide the window completely)
WshShell.Run "cmd.exe /c cd /d """ & strPath & """ && npm run dev", 0, False

' Wait 5.5 seconds for servers to start
WScript.Sleep 5500

' Launch the browser automatically
WshShell.Run "http://localhost:5173"
