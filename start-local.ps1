# 🚀 Script de Inicio Local - Arturito Compras (PowerShell)
# Inicia el servidor SOLO para localhost (sin acceso de red)

Write-Host ""
Write-Host "========================================"
Write-Host "  Arturito Compras - Inicio Local"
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

Write-Host ""
Write-Host "🚀 Iniciando servidor LOCAL..."
Write-Host ""
Write-Host "📱 Accede desde tu computadora:"
Write-Host "   http://localhost:3000/es"
Write-Host "   http://localhost:3000/pt"
Write-Host ""
Write-Host "⏳ Iniciando..."
Write-Host "   Presiona Ctrl+C para detener el servidor"
Write-Host ""

# Iniciar el servidor
npm run dev
