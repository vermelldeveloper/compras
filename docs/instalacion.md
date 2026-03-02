# 🚀 Guía de Instalación - Arturito Compras

**Versión:** 1.0  
**Fecha:** 2 de Marzo de 2026  
**Sistemas soportados:** Windows, macOS, Linux

---

## 🎯 Guía Rápida por Sistema Operativo

### 🪟 Windows

**Guía detallada:** [instalacion_windows.md](instalacion_windows.md) ← **RECOMENDADO**

**Resumen rápido:**
1. Instalar Node.js desde https://nodejs.org/ (versión LTS)
2. Descargar y descomprimir el proyecto
3. Abrir CMD en la carpeta del proyecto
4. Ejecutar: `npm install`
5. Ejecutar: Doble click en `start-local.bat`
6. Abrir: `http://localhost:3000`

### 🍎 macOS

**Resumen rápido:**
1. Instalar Node.js:
   - Opción A: Descargar desde https://nodejs.org/ (versión LTS)
   - Opción B: Usar Homebrew: `brew install node`
2. Descargar el proyecto
3. Abrir Terminal en la carpeta del proyecto
4. Ejecutar: `npm install`
5. Ejecutar: `./start-local.sh`
6. Abrir: `http://localhost:3000`

### 🐧 Linux

**Resumen rápido:**
1. Instalar Node.js:
   - Ubuntu/Debian: `sudo apt install nodejs npm`
   - Fedora: `sudo dnf install nodejs npm`
   - Arch: `sudo pacman -S nodejs npm`
2. Descargar el proyecto
3. Abrir Terminal en la carpeta del proyecto
4. Ejecutar: `npm install`
5. Ejecutar: `./start-local.sh`
6. Abrir: `http://localhost:3000`

---

## 📋 Requisitos Previos (Todos los Sistemas)

### Software Necesario

| Software | Versión Mínima | Versión Recomendada | Descarga |
|----------|----------------|---------------------|----------|
| **Node.js** | 18.0.0 | 20.11.0 LTS | https://nodejs.org/ |
| **npm** | 9.0.0 | 10.2.4 | (incluido con Node.js) |

### Recursos del Sistema

- **Espacio en disco:** 500 MB mínimo (1 GB recomendado)
- **RAM:** 2 GB mínimo (4 GB recomendado)
- **Conexión a Internet:** Requerida para instalación inicial

---

## 🔧 Instalación Detallada

### Paso 1: Instalar Node.js y npm

#### Windows

1. Ve a https://nodejs.org/
2. Descarga la versión **LTS** (Long Term Support)
3. Ejecuta el instalador
4. **IMPORTANTE:** Marca la opción **"Add to PATH"**
5. Completa la instalación
6. Verifica en CMD:
   ```cmd
   node --version
   npm --version
   ```

**Guía completa:** [instalacion_windows.md](instalacion_windows.md)

#### macOS

**Opción A - Instalador oficial:**
1. Ve a https://nodejs.org/
2. Descarga la versión **LTS**
3. Ejecuta el instalador .pkg
4. Sigue las instrucciones
5. Verifica en Terminal:
   ```bash
   node --version
   npm --version
   ```

**Opción B - Homebrew (recomendado):**
```bash
# Instalar Homebrew si no lo tienes
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instalar Node.js
brew install node

# Verificar
node --version
npm --version
```

#### Linux

**Ubuntu/Debian:**
```bash
# Actualizar repositorios
sudo apt update

# Instalar Node.js y npm
sudo apt install nodejs npm

# Verificar
node --version
npm --version
```

**Fedora:**
```bash
# Instalar Node.js y npm
sudo dnf install nodejs npm

# Verificar
node --version
npm --version
```

**Arch Linux:**
```bash
# Instalar Node.js y npm
sudo pacman -S nodejs npm

# Verificar
node --version
npm --version
```

---

### Paso 2: Descargar el Proyecto

#### Opción A: Clonar con Git (si tienes Git instalado)

```bash
git clone [URL_DEL_REPOSITORIO]
cd arturito_compras
```

#### Opción B: Descargar ZIP

1. Ve al repositorio del proyecto
2. Click en "Code" → "Download ZIP"
3. Descomprime el archivo
4. Navega a la carpeta descomprimida

---

### Paso 3: Instalar Dependencias

#### Todos los Sistemas

1. Abre la terminal/CMD en la carpeta del proyecto
2. Ejecuta:
   ```bash
   npm install
   ```
3. Espera a que termine (5-10 minutos la primera vez)

**Nota:** Los scripts de inicio (`start-local.sh`, `start-local.bat`, etc.) **ya incluyen** esta verificación y ejecutarán `npm install` automáticamente si no encuentran la carpeta `node_modules`.

---

### Paso 4: Iniciar la Aplicación

#### Windows

**Opción 1 - Scripts automáticos (Recomendado):**
- **Uso local:** Doble click en `start-local.bat`
- **Con acceso de red:** Doble click en `start-server.bat`

**Opción 2 - PowerShell:**
- **Uso local:** Click derecho en `start-local.ps1` → "Ejecutar con PowerShell"
- **Con acceso de red:** Click derecho en `start-server.ps1` → "Ejecutar con PowerShell"

**Opción 3 - Manual:**
```cmd
npm run dev
```

#### macOS / Linux

**Opción 1 - Scripts automáticos (Recomendado):**
```bash
# Uso local (solo tu computadora)
./start-local.sh

# Con acceso de red (celular/tablet en misma WiFi)
./start-server.sh
```

**Opción 2 - Manual:**
```bash
npm run dev
```

---

### Paso 5: Abrir en el Navegador

Una vez iniciado el servidor, abre tu navegador y ve a:

- **Español:** http://localhost:3000/es
- **Português:** http://localhost:3000/pt
- **Admin:** http://localhost:3000/es/admin

---

## 📜 Scripts Disponibles

### Scripts de Inicio

| Script | Sistema | Descripción |
|--------|---------|-------------|
| `start-local.sh` | macOS/Linux | Servidor local (solo localhost) |
| `start-server.sh` | macOS/Linux | Servidor con acceso de red |
| `start-local.bat` | Windows | Servidor local (solo localhost) |
| `start-server.bat` | Windows | Servidor con acceso de red |
| `start-local.ps1` | Windows | Servidor local (PowerShell) |
| `start-server.ps1` | Windows | Servidor con acceso de red (PowerShell) |

### Características de los Scripts

Todos los scripts incluyen:
- ✅ **Verificación de Node.js y npm** (te avisan si no están instalados)
- ✅ **Instalación automática de dependencias** (si no existen)
- ✅ **Detección de servidores previos** (limpia puertos ocupados)
- ✅ **Mensajes claros** de estado y URLs
- ✅ **Detección de IP local** (para acceso desde otros dispositivos)

### Comandos npm

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start

# Verificar errores de código
npm run lint
```

---

## 🔧 Solución de Problemas

### Problema: "command not found: node" o "node no se reconoce"

**Causa:** Node.js no está instalado o no está en el PATH.

**Solución:**
1. Verifica la instalación: `node --version`
2. Si no funciona, reinstala Node.js
3. Asegúrate de marcar "Add to PATH" (Windows)
4. Reinicia la terminal/CMD
5. En macOS/Linux, verifica: `which node`

---

### Problema: "npm install" falla

**Soluciones:**

1. **Limpiar caché:**
   ```bash
   npm cache clean --force
   npm install
   ```

2. **Eliminar node_modules y reinstalar:**
   ```bash
   # Windows
   rmdir /s /q node_modules
   del package-lock.json
   npm install

   # macOS/Linux
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Verificar conexión a Internet**

4. **Verificar permisos:**
   - Windows: Ejecutar CMD como Administrador
   - macOS/Linux: Usar `sudo npm install` (no recomendado, mejor arreglar permisos)

---

### Problema: Puerto 3000 ocupado

**Windows:**
```cmd
# Ver qué está usando el puerto
netstat -ano | findstr :3000

# Matar el proceso (reemplaza PID con el número que viste)
taskkill /PID [PID] /F
```

**macOS/Linux:**
```bash
# Ver qué está usando el puerto
lsof -i :3000

# Matar el proceso (reemplaza PID con el número que viste)
kill -9 [PID]
```

**O usar otro puerto:**
```bash
# Windows
set PORT=3001
npm run dev

# macOS/Linux
PORT=3001 npm run dev
```

---

### Problema: Cambios no se reflejan

**Solución:**
1. Detén el servidor (Ctrl+C)
2. Borra la carpeta `.next`:
   ```bash
   # Windows
   rmdir /s /q .next

   # macOS/Linux
   rm -rf .next
   ```
3. Reinicia el servidor

---

### Problema: Permisos en PowerShell (Windows)

**Error:** "no se puede cargar porque la ejecución de scripts está deshabilitada"

**Solución:**
```powershell
# Abrir PowerShell como Administrador
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

### Problema: Scripts .sh no ejecutan (macOS/Linux)

**Error:** "Permission denied"

**Solución:**
```bash
# Dar permisos de ejecución
chmod +x start-local.sh
chmod +x start-server.sh

# Ejecutar
./start-local.sh
```

---

## 📱 Acceso desde Otros Dispositivos

Para acceder desde celular/tablet en la misma red WiFi:

1. **Usa el script de servidor:**
   - Windows: `start-server.bat` o `start-server.ps1`
   - macOS/Linux: `./start-server.sh`

2. **Anota la IP local** que muestra el script
   - Ejemplo: `192.168.1.100`

3. **En tu dispositivo móvil:**
   - Conéctate a la misma WiFi
   - Abre el navegador
   - Ve a: `http://192.168.1.100:3000/es`

**Si no funciona:**
- Verifica que ambos dispositivos estén en la misma red
- Desactiva temporalmente el firewall
- Verifica que el servidor esté corriendo con `-H 0.0.0.0`

---

## 🎯 Verificación de Instalación

Ejecuta estos comandos para verificar que todo está correcto:

```bash
# 1. Verificar Node.js
node --version
# Debe mostrar: v20.x.x o superior

# 2. Verificar npm
npm --version
# Debe mostrar: 10.x.x o superior

# 3. Verificar que estás en la carpeta correcta
ls package.json  # macOS/Linux
dir package.json # Windows
# Debe mostrar el archivo package.json

# 4. Verificar dependencias instaladas
ls node_modules  # macOS/Linux
dir node_modules # Windows
# Debe mostrar una carpeta con muchas subcarpetas
```

---

## 📚 Próximos Pasos

Una vez instalado:

1. **Lee la guía de uso:** [guia_uso_simple.md](guia_uso_simple.md)
2. **Prueba las funcionalidades básicas:**
   - Agregar productos
   - Comparar precios
   - Optimizar compra
3. **Si eres admin:** Aprende a usar el módulo admin
4. **Lee la documentación completa:** [README.md](README.md)

---

## 📞 Ayuda Adicional

### Documentación

- **Windows:** [instalacion_windows.md](instalacion_windows.md) - Guía detallada paso a paso
- **Guía de Uso:** [guia_uso_simple.md](guia_uso_simple.md)
- **Referencia Rápida:** [referencia_rapida.md](referencia_rapida.md)
- **Documentación Completa:** [README.md](README.md)

### Recursos Externos

- **Node.js:** https://nodejs.org/
- **npm:** https://www.npmjs.com/
- **Next.js:** https://nextjs.org/docs

---

## ✅ Checklist de Instalación

- [ ] Node.js instalado (v18+)
- [ ] npm instalado (v9+)
- [ ] Proyecto descargado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Servidor iniciado correctamente
- [ ] Aplicación abierta en navegador
- [ ] Funcionalidades básicas probadas

---

**Última actualización:** 2 de Marzo de 2026  
**Versión:** 1.0  
**Sistemas:** Windows 10/11, macOS 10.15+, Linux (Ubuntu 20.04+, Fedora 35+, Arch)
