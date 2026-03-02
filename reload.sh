#!/bin/bash

# 🔄 Script de Reinicio Completo - Arturito Compras
# Limpia y reinicia el proyecto desde cero

echo "🛑 Deteniendo servidores en puertos 3000-3003..."
lsof -ti:3000,3001,3002,3003 2>/dev/null | xargs kill -9 2>/dev/null || true

echo "🔧 Aumentando límite de archivos abiertos..."
ulimit -n 10240

echo "🧹 Limpiando archivos de build y dependencias..."
rm -rf node_modules
rm -rf .next
rm -f package-lock.json

echo "🗑️  Limpiando caché de npm..."
npm cache clean --force

echo "📦 Instalando dependencias..."
npm install

echo "✅ Verificando permisos de node_modules..."
chmod -R u+r node_modules 2>/dev/null || true

LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}')

echo ""
echo "✅ Proyecto reiniciado exitosamente!"
echo ""
echo "Para iniciar el servidor, usa el script:"
echo "  ./start-server.sh"
echo ""
echo "O manualmente:"
echo "  npm run dev              # Solo local"
echo "  npm run dev -- -H 0.0.0.0  # Accesible desde red local (WiFi)"
echo ""
if [ ! -z "$LOCAL_IP" ]; then
  echo "Tu IP local actual: $LOCAL_IP"
else
  echo "⚠️  No se pudo detectar IP local. Usa 'ifconfig' para encontrarla."
fi
echo ""

