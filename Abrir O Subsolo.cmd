@echo off
chcp 65001 >nul
title O Subsolo
cd /d "%~dp0"
set "PATH=%PATH%;%ProgramFiles%\nodejs"

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo O Node.js não foi encontrado. Instale-o em https://nodejs.org e tente de novo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Preparando o projeto pela primeira vez. Isso pode levar alguns minutos.
  call npm.cmd install
)

echo.
echo O navegador vai abrir em instantes.
echo Deixe esta janela aberta enquanto usa o site.
echo Para encerrar, feche esta janela.
echo.
call npm.cmd run dev -- --open
pause
