# 🚀 Script de Inicio del Servidor - Arturito Compras (PowerShell)
# Inicia el servidor con acceso desde la red local (WiFi)

Write-Host ""
Write-Host "========================================"
Write-Host "  Arturito Compras - Servidor de Red"
Write-Host "========================================"
Write-Host ""

# Verificar si Node.js está instalado
try {
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "✅ Node.js y npm encontrados" -ForegroundColor Green
    Write-Host "   Node: $nodeVersion"
    Write-Host "   npm: $npmVersion"
    Write-Host ""
}
catch {
    Write-Host "❌ ERROR: Node.js no está instalado" -ForegroundColor Red
    Write-Host ""
    Write-Host "📥 Por favor, instala Node.js desde:"
    Write-Host "   https://nodejs.org/"
    Write-Host ""
    Write-Host "   Descarga la versión LTS (recomendada)"
    Write-Host ""
    Read-Host "Presiona Enter para salir"
    exit 1
}

# Verificar si node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "⚠️  node_modules no encontrado" -ForegroundColor Yellow
    Write-Host "📦 Instalando dependencias..."
    Write-Host "   Esto puede tomar varios minutos la primera vez..."
    Write-Host ""
    
    npm install
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "❌ ERROR: Falló la instalación de dependencias" -ForegroundColor Red
        Write-Host ""
        Read-Host "Presiona Enter para salir"
        exit 1
    }
    
    Write-Host ""
    Write-Host "✅ Dependencias instaladas correctamente" -ForegroundColor Green
    Write-Host ""
}

# Detener procesos previos en puerto 3000
Write-Host "🛑 Deteniendo servidores previos..."
$processes = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($processes) {
    foreach ($process in $processes) {
        $pid = $process.OwningProcess
        Write-Host "   Deteniendo proceso $pid"
        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    }
}

# Obtener IP local
Write-Host ""
Write-Host "🌐 Obteniendo IP local..."
$localIP = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "Wi-Fi*" -ErrorAction SilentlyContinue | Select-Object -First 1).IPAddress
if (-not $localIP) {
    $localIP = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "Ethernet*" -ErrorAction SilentlyContinue | Select-Object -First 1).IPAddress
}

Write-Host ""
Write-Host "🚀 Iniciando servidor de desarrollo..."
Write-Host ""
Write-Host "📱 Accede desde tu computadora:"
Write-Host "   http://localhost:3000/es"
Write-Host "   http://localhost:3000/pt"
Write-Host ""

if ($localIP) {
    Write-Host "📱 Accede desde tu teléfono (misma red WiFi):"
    Write-Host "   http://$($localIP):3000/es"
    Write-Host "   http://$($localIP):3000/pt"
} else {
    Write-Host "⚠️  No se pudo detectar IP local. Usa 'ipconfig' para encontrarla manualmente." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "⏳ Iniciando..."
Write-Host "   Presiona Ctrl+C para detener el servidor"
Write-Host ""

# Iniciar el servidor con acceso de red
npm run dev -- -H 0.0.0.0
