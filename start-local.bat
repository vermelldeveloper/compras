@echo off
REM 🚀 Script de Inicio Local - Arturito Compras (Windows)
REM Inicia el servidor SOLO para localhost (sin acceso de red)

echo.
echo ========================================
echo   Arturito Compras - Inicio Local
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

echo.
echo 🚀 Iniciando servidor LOCAL...
echo.
echo 📱 Accede desde tu computadora:
echo    http://localhost:3000/es
echo    http://localhost:3000/pt
echo.
echo ⏳ Iniciando...
echo    Presiona Ctrl+C para detener el servidor
echo.

REM Iniciar el servidor
npm run dev

pause
