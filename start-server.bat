@echo off
REM 🚀 Script de Inicio del Servidor - Arturito Compras (Windows)
REM Inicia el servidor con acceso desde la red local (WiFi)

echo.
echo ========================================
echo   Arturito Compras - Servidor de Red
echo ========================================
echo.

REM Verificar si Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ ERROR: Node.js no está instalado
    echo.
    echo 📥 Por favor, instala Node.js desde:
    echo    https://nodejs.org/
    echo.
    echo    Descarga la versión LTS (recomendada^)
    echo.
    pause
    exit /b 1
)

REM Verificar si npm está instalado
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ ERROR: npm no está instalado
    echo.
    echo 📥 npm se instala automáticamente con Node.js
    echo    Reinstala Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js y npm encontrados
node --version
npm --version
echo.

REM Verificar si node_modules existe
if not exist "node_modules\" (
    echo ⚠️  node_modules no encontrado
    echo 📦 Instalando dependencias...
    echo    Esto puede tomar varios minutos la primera vez...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ❌ ERROR: Falló la instalación de dependencias
        echo.
        pause
        exit /b 1
    )
    echo.
    echo ✅ Dependencias instaladas correctamente
    echo.
)

REM Detener procesos previos en puerto 3000
echo 🛑 Deteniendo servidores previos...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    echo    Deteniendo proceso %%a
    taskkill /F /PID %%a >nul 2>nul
)

REM Obtener IP local
echo.
echo 🌐 Obteniendo IP local...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    set LOCAL_IP=%%a
    goto :ip_found
)
:ip_found
set LOCAL_IP=%LOCAL_IP:~1%

echo.
echo 🚀 Iniciando servidor de desarrollo...
echo.
echo 📱 Accede desde tu computadora:
echo    http://localhost:3000/es
echo    http://localhost:3000/pt
echo.
if defined LOCAL_IP (
    echo 📱 Accede desde tu teléfono (misma red WiFi^):
    echo    http://%LOCAL_IP%:3000/es
    echo    http://%LOCAL_IP%:3000/pt
) else (
    echo ⚠️  No se pudo detectar IP local. Usa 'ipconfig' para encontrarla manualmente.
)
echo.
echo ⏳ Iniciando...
echo    Presiona Ctrl+C para detener el servidor
echo.

REM Iniciar el servidor con acceso de red
npm run dev -- -H 0.0.0.0

pause
