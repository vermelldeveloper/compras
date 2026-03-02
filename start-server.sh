#!/bin/bash

# 🚀 Script de Inicio del Servidor - Arturito Compras
# Inicia el servidor con acceso desde la red local (WiFi)

echo ""
echo "========================================"
echo "  Arturito Compras - Servidor de Red"
echo "========================================"
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ ERROR: Node.js no está instalado"
    echo ""
    echo "📥 Por favor, instala Node.js desde:"
    echo "   https://nodejs.org/"
    echo ""
    echo "   O usa un gestor de paquetes:"
    echo "   - macOS: brew install node"
    echo "   - Ubuntu/Debian: sudo apt install nodejs npm"
    echo "   - Fedora: sudo dnf install nodejs npm"
    echo ""
    exit 1
fi

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ ERROR: npm no está instalado"
    echo ""
    echo "📥 npm se instala automáticamente con Node.js"
    echo "   Reinstala Node.js desde: https://nodejs.org/"
    echo ""
    exit 1
fi

echo "✅ Node.js y npm encontrados"
node --version
npm --version
echo ""

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo "⚠️  node_modules no encontrado"
    echo "📦 Instalando dependencias..."
    echo "   Esto puede tomar varios minutos la primera vez..."
    echo ""
    npm install
    if [ $? -ne 0 ]; then
        echo ""
        echo "❌ ERROR: Falló la instalación de dependencias"
        echo ""
        exit 1
    fi
    echo ""
    echo "✅ Dependencias instaladas correctamente"
    echo ""
fi

echo "🛑 Deteniendo servidores previos..."
lsof -ti:3000,3001,3002,3003 2>/dev/null | xargs kill -9 2>/dev/null || true

echo "🔧 Aumentando límite de archivos abiertos..."
ulimit -n 10240

echo "✅ Verificando permisos de node_modules..."
chmod -R u+r node_modules 2>/dev/null || true

echo "🌐 Obteniendo IP local..."
LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}')

echo ""
echo "🚀 Iniciando servidor de desarrollo..."
echo ""
echo "📱 Accede desde tu computadora:"
echo "   http://localhost:3000/es"
echo ""
if [ ! -z "$LOCAL_IP" ]; then
  echo "📱 Accede desde tu teléfono (misma red WiFi):"
  echo "   http://$LOCAL_IP:3000/es"
  echo "   http://$LOCAL_IP:3000/pt"
else
  echo "⚠️  No se pudo detectar IP local. Usa 'ifconfig' para encontrarla manualmente."
fi
echo ""
echo "⏳ Iniciando..."
echo "   Presiona Ctrl+C para detener el servidor"
echo ""

npm run dev -- -H 0.0.0.0

