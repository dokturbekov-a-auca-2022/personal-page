@echo off
setlocal
cd /d "%~dp0"
set "PORT=8792"
set "RUNTIME=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime"
if exist ".venv\Scripts\python.exe" (
  ".venv\Scripts\python.exe" app.py --open
  goto finished
)
if exist "%RUNTIME%\selected-framework" set /p SELECTED=<"%RUNTIME%\selected-framework"
if defined SELECTED if exist "%SELECTED%\dependencies\python\python.exe" (
  "%SELECTED%\dependencies\python\python.exe" app.py --open
  goto finished
)
if exist "%RUNTIME%\dependencies\python\python.exe" (
  "%RUNTIME%\dependencies\python\python.exe" app.py --open
  goto finished
)
where py.exe >nul 2>nul
if not errorlevel 1 (
  py -3 app.py --open
  goto finished
)
python.exe app.py --open
:finished
if errorlevel 1 (
  echo This editor needs Python 3.10 or newer. See README.md for setup.
  pause
)
endlocal
