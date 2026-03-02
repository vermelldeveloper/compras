# 🪟 Guía de Instalación en Windows - Arturito Compras

**Para:** Usuarios de Windows sin experiencia técnica  
**Tiempo estimado:** 15-30 minutos  
**Fecha:** 2 de Marzo de 2026

---

## 📋 Requisitos Previos

Antes de empezar, necesitas:

- ✅ Windows 10 o Windows 11
- ✅ Conexión a Internet
- ✅ Al menos 500 MB de espacio libre en disco
- ✅ Permisos de administrador (para instalar software)

---

## 🎯 Paso 1: Instalar Node.js

Node.js es el software que permite ejecutar la aplicación.

### 1.1 Descargar Node.js

1. Abre tu navegador (Chrome, Edge, Firefox)
2. Ve a: **https://nodejs.org/**
3. Verás dos botones de descarga:
   - **LTS** (Long Term Support) ← **DESCARGA ESTE**
   - Current (última versión)
4. Click en el botón **LTS** (versión recomendada)
5. Se descargará un archivo como: `node-v20.11.0-x64.msi`

### 1.2 Instalar Node.js

1. **Abre el archivo descargado** (doble click)
2. Si aparece una advertencia de seguridad, click en **"Sí"** o **"Ejecutar"**
3. En el instalador:
   - Click **"Next"** (Siguiente)
   - Acepta los términos: **"I accept..."** → **"Next"**
   - Deja la ubicación por defecto → **"Next"**
   - **IMPORTANTE:** Asegúrate de que esté marcado:
     - ☑️ **"Add to PATH"** (Agregar al PATH)
     - ☑️ **"npm package manager"** (Gestor de paquetes npm)
   - Click **"Next"**
   - Click **"Install"** (Instalar)
4. Espera a que termine la instalación (2-3 minutos)
5. Click **"Finish"** (Finalizar)

### 1.3 Verificar la Instalación

1. Abre el **Símbolo del sistema** (CMD):
   - Presiona `Windows + R`
   - Escribe: `cmd`
   - Presiona Enter
2. En la ventana negra que aparece, escribe:
   ```
   node --version
   ```
3. Presiona Enter
4. Deberías ver algo como: `v20.11.0`
5. Ahora escribe:
   ```
   npm --version
   ```
6. Presiona Enter
7. Deberías ver algo como: `10.2.4`

**✅ Si ves los números de versión, Node.js está instalado correctamente.**

**❌ Si ves un error como "no se reconoce como comando":**
- Cierra y vuelve a abrir el CMD
- Si persiste, reinicia tu computadora
- Si aún no funciona, reinstala Node.js asegurándote de marcar "Add to PATH"

---

## 📥 Paso 2: Descargar el Proyecto

### Opción A: Descargar como ZIP (Más Fácil)

1. Ve a la ubicación del proyecto (si está en GitHub u otro repositorio)
2. Click en el botón **"Code"** o **"Código"**
3. Click en **"Download ZIP"**
4. Guarda el archivo en una carpeta fácil de encontrar (ej: `C:\Proyectos\`)
5. **Descomprime el archivo ZIP**:
   - Click derecho en el archivo ZIP
   - Selecciona **"Extraer todo..."**
   - Click **"Extraer"**

### Opción B: Si tienes el proyecto en una USB o carpeta compartida

1. Copia la carpeta `arturito_compras` a tu computadora
2. Recomendado: Guárdala en `C:\Proyectos\arturito_compras`

---

## 📦 Paso 3: Instalar Dependencias del Proyecto

Las dependencias son las librerías y herramientas que necesita la aplicación.

### 3.1 Abrir la Carpeta del Proyecto

1. Abre el **Explorador de Archivos** (Windows + E)
2. Navega a la carpeta donde descomprimiste el proyecto
3. Entra a la carpeta `arturito_compras`
4. Deberías ver archivos como:
   - `package.json`
   - `README.md`
   - Carpetas: `app`, `components`, `docs`, etc.

### 3.2 Abrir CMD en la Carpeta del Proyecto

**Método 1 (Más fácil - Windows 10/11):**
1. En el Explorador de Archivos, estando dentro de la carpeta del proyecto
2. Click en la barra de direcciones (donde dice la ruta)
3. Escribe: `cmd`
4. Presiona Enter
5. Se abrirá el CMD ya en la carpeta correcta

**Método 2 (Alternativo):**
1. Abre el CMD (Windows + R → `cmd` → Enter)
2. Navega a la carpeta del proyecto:
   ```
   cd C:\Proyectos\arturito_compras
   ```
   (Ajusta la ruta según donde guardaste el proyecto)

### 3.3 Instalar Dependencias

1. En el CMD, dentro de la carpeta del proyecto, escribe:
   ```
   npm install
   ```
2. Presiona Enter
3. **Espera pacientemente** (puede tomar 5-10 minutos la primera vez)
4. Verás muchos mensajes en pantalla (es normal)
5. Cuando termine, verás algo como:
   ```
   added 324 packages in 5m
   ```

**✅ Si no hay errores, las dependencias están instaladas.**

**❌ Si hay errores:**
- Verifica que estás en la carpeta correcta (debe tener `package.json`)
- Verifica tu conexión a Internet
- Intenta de nuevo: `npm install`

---

## 🚀 Paso 4: Iniciar la Aplicación

Ahora tienes **DOS opciones** para iniciar la aplicación:

### Opción A: Usando Scripts Automáticos (Recomendado)

#### Para Uso Local (Solo en tu PC)

**Usando .bat (Más compatible):**
1. En el Explorador de Archivos, dentro de la carpeta del proyecto
2. Busca el archivo: `start-local.bat`
3. **Doble click** en el archivo
4. Se abrirá una ventana negra con el servidor iniciándose
5. Espera a que veas: `✓ Ready in 2.3s`

**Usando PowerShell (Alternativo):**
1. Click derecho en el archivo: `start-local.ps1`
2. Selecciona **"Ejecutar con PowerShell"**
3. Si aparece un error de permisos, sigue las instrucciones en [Solución de Problemas](#problema-2-powershell-no-permite-ejecutar-scripts)

#### Para Acceso desde Celular/Tablet (Misma WiFi)

**Usando .bat:**
1. Doble click en: `start-server.bat`
2. El script te mostrará la IP local para acceder desde otros dispositivos

**Usando PowerShell:**
1. Click derecho en: `start-server.ps1`
2. Selecciona **"Ejecutar con PowerShell"**

### Opción B: Manualmente desde CMD

1. Abre CMD en la carpeta del proyecto (ver Paso 3.2)
2. Escribe:
   ```
   npm run dev
   ```
3. Presiona Enter
4. Espera a que veas: `✓ Ready in 2.3s`

---

## 🌐 Paso 5: Abrir la Aplicación en el Navegador

1. Abre tu navegador favorito (Chrome, Edge, Firefox)
2. En la barra de direcciones, escribe:
   ```
   http://localhost:3000
   ```
3. Presiona Enter
4. **¡Deberías ver la aplicación funcionando!**

### URLs Disponibles

- **Español:** `http://localhost:3000/es`
- **Português:** `http://localhost:3000/pt`
- **Admin:** `http://localhost:3000/es/admin`

---

## 🛑 Paso 6: Detener la Aplicación

Cuando termines de usar la aplicación:

1. Ve a la ventana del CMD donde está corriendo el servidor
2. Presiona: **Ctrl + C**
3. Si pregunta "Terminar trabajo por lotes (S/N)?", escribe: **S**
4. Presiona Enter
5. El servidor se detendrá

---

## 🔧 Solución de Problemas

### Problema 1: "node no se reconoce como comando"

**Causa:** Node.js no está en el PATH del sistema.

**Solución:**
1. Reinstala Node.js
2. Asegúrate de marcar **"Add to PATH"** durante la instalación
3. Reinicia tu computadora después de instalar

### Problema 2: PowerShell no permite ejecutar scripts

**Causa:** Política de ejecución de PowerShell restringida.

**Solución:**
1. Abre PowerShell **como Administrador**:
   - Click derecho en el botón de Windows
   - Selecciona **"Windows PowerShell (Administrador)"**
2. Escribe:
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Presiona Enter
4. Cuando pregunte, escribe: **S** (Sí)
5. Cierra PowerShell
6. Intenta ejecutar el script de nuevo

### Problema 3: "npm install" falla con errores

**Posibles causas y soluciones:**

**A) Problema de permisos:**
- Ejecuta CMD **como Administrador**:
  - Click derecho en el botón de Windows
  - Selecciona **"Símbolo del sistema (Administrador)"**
  - Navega a la carpeta del proyecto
  - Ejecuta `npm install` de nuevo

**B) Caché corrupto:**
```
npm cache clean --force
npm install
```

**C) Sin conexión a Internet:**
- Verifica tu conexión
- Desactiva temporalmente el antivirus/firewall
- Intenta de nuevo

### Problema 4: Puerto 3000 ya está en uso

**Síntoma:** Error que dice "Port 3000 is already in use"

**Solución:**

**Opción A - Cerrar el proceso:**
1. Abre CMD como Administrador
2. Escribe:
   ```
   netstat -ano | findstr :3000
   ```
3. Verás algo como: `TCP 0.0.0.0:3000 ... LISTENING 12345`
4. El número al final (12345) es el PID del proceso
5. Escribe:
   ```
   taskkill /PID 12345 /F
   ```
   (Reemplaza 12345 con el número que viste)

**Opción B - Usar otro puerto:**
1. En el CMD, dentro del proyecto:
   ```
   set PORT=3001
   npm run dev
   ```
2. Abre: `http://localhost:3001`

### Problema 5: La página no carga o muestra error

**Soluciones:**

1. **Verifica que el servidor esté corriendo:**
   - Deberías ver mensajes en el CMD
   - Busca: `✓ Ready in X.Xs`

2. **Limpia caché del navegador:**
   - Presiona: **Ctrl + Shift + Delete**
   - Selecciona "Caché" o "Archivos temporales"
   - Click en "Borrar"

3. **Prueba en modo incógnito:**
   - Chrome/Edge: **Ctrl + Shift + N**
   - Firefox: **Ctrl + Shift + P**

4. **Reinicia el servidor:**
   - Detén el servidor (Ctrl + C)
   - Vuelve a iniciarlo

### Problema 6: Cambios en el código no se reflejan

**Solución:**
1. Detén el servidor (Ctrl + C)
2. Borra la carpeta `.next`:
   ```
   rmdir /s /q .next
   ```
3. Inicia el servidor de nuevo

---

## 📱 Acceder desde Celular/Tablet

Si usaste `start-server.bat` o `start-server.ps1`:

1. **En tu computadora:**
   - Verifica la IP local que muestra el script
   - Ejemplo: `192.168.1.100`

2. **En tu celular/tablet:**
   - Conéctate a la **misma red WiFi** que tu computadora
   - Abre el navegador
   - Escribe: `http://192.168.1.100:3000/es`
   - (Reemplaza la IP con la que viste en tu computadora)

**Si no funciona:**
- Verifica que ambos dispositivos estén en la misma WiFi
- Desactiva temporalmente el Firewall de Windows:
  - Windows + R → `firewall.cpl` → Enter
  - Click en "Activar o desactivar Firewall de Windows"
  - Desactiva para "Red privada"
  - Intenta de nuevo
  - **No olvides reactivarlo después**

---

## 🎯 Próximos Pasos

Una vez que la aplicación esté funcionando:

1. **Lee la guía de uso:** [docs/guia_uso_simple.md](guia_uso_simple.md)
2. **Prueba las funcionalidades:**
   - Agregar productos al carrito
   - Comparar precios
   - Optimizar compra
3. **Si eres administrador:** Aprende a actualizar precios en el módulo admin

---

## 📞 Ayuda Adicional

### Documentación Relacionada

- **Guía de Uso:** [docs/guia_uso_simple.md](guia_uso_simple.md)
- **Referencia Rápida:** [docs/referencia_rapida.md](referencia_rapida.md)
- **Situación del Proyecto:** [docs/situacion_real_y_roadmap.md](situacion_real_y_roadmap.md)

### Comandos Útiles

```bash
# Ver versión de Node.js
node --version

# Ver versión de npm
npm --version

# Instalar dependencias
npm install

# Iniciar servidor (desarrollo)
npm run dev

# Limpiar caché de npm
npm cache clean --force

# Ver qué está usando el puerto 3000
netstat -ano | findstr :3000
```

---

## 💡 Consejos

1. **Primera vez:** La instalación de dependencias puede tomar 10-15 minutos
2. **Siguientes veces:** Iniciar el servidor toma solo 5-10 segundos
3. **Mantén actualizado Node.js:** Cada 6 meses verifica si hay nueva versión LTS
4. **Backup:** Haz copia de la carpeta del proyecto antes de hacer cambios importantes
5. **Firewall:** Si tienes problemas de conexión, verifica el Firewall de Windows

---

## ✅ Checklist de Instalación

Marca cada paso conforme lo completes:

- [ ] Node.js instalado y verificado (`node --version`)
- [ ] npm instalado y verificado (`npm --version`)
- [ ] Proyecto descargado y descomprimido
- [ ] Dependencias instaladas (`npm install`)
- [ ] Servidor iniciado correctamente
- [ ] Aplicación abierta en el navegador (`http://localhost:3000`)
- [ ] Probado agregar productos al carrito
- [ ] Probado comparación de precios

**¡Felicidades! Ya tienes Arturito Compras funcionando en tu computadora Windows.**

---

**Última actualización:** 2 de Marzo de 2026  
**Versión:** 1.0  
**Sistema operativo:** Windows 10/11
