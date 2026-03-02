# 🛒 Arturito Compras

**Aplicación web para comparar precios de supermercados y optimizar tu compra.**

> ⚠️ **Estado Actual:** Prototipo funcional con datos estáticos. Los precios deben actualizarse manualmente. **No está listo para uso público masivo.**

📚 **Documentación completa:** Ver carpeta `/docs/`
- 📖 [Situación Real y Roadmap](docs/situacion_real_y_roadmap.md) - Explicación completa para personas no técnicas
- 📊 [Resumen Ejecutivo](docs/resumen_ejecutivo.md) - Resumen de una página
- 🎯 [Guía de Uso Simple](docs/guia_uso_simple.md) - Cómo usar la app y el módulo admin
- 🔧 [Estado Actual Técnico](docs/estado_actual.md) - Documentación técnica detallada
- ⚙️ [Módulo Admin](docs/admin_module.md) - Documentación del módulo administrativo

## ✅ Lo Que Funciona HOY

### Aplicación Principal
- ✅ **Búsqueda de productos**: 39 productos en 12 categorías con búsqueda por sinónimos
- ✅ **Carrito de compras**: Agregar, editar cantidades, cambiar marcas (marcas blancas y comerciales)
- ✅ **Comparación de precios**: Ver costos en 6 supermercados (Mercadona, Lidl, Gadis, Eroski, Carrefour, Alcampo)
- ✅ **Optimización multi-tienda**: Sugerencias para comprar en 2-3 tiendas y ahorrar más
- ✅ **Sistema de variantes**: ~108 variantes con diferentes marcas por producto
- ✅ **Diseño mobile-first**: Optimizado para celulares con carrito flotante
- ✅ **Dos idiomas**: Español y Portugués (next-intl)
- ✅ **Geolocalización**: 10 ubicaciones en Ourense con coordenadas GPS

### Módulo Administrativo
- ✅ **Interfaz visual** para actualizar precios sin tocar código
- ✅ **Gestión de stock**: Marcar productos disponibles/agotados
- ✅ **Promociones**: Agregar precios promocionales
- ✅ **Edición de productos**: Modificar sinónimos y unidades
- ✅ **Export JSON**: Descargar cambios para actualizar el sistema

**Acceso admin:** `http://localhost:3000/es/admin`

## ❌ Limitaciones Actuales

- ❌ **Sin base de datos**: Precios en archivos JSON locales
- ❌ **Actualización manual**: Alguien debe actualizar precios a mano
- ❌ **Solo local**: No está en internet público (no hay URL como www.arturitocompras.com)
- ❌ **Sin usuarios**: No hay cuentas, login, ni listas guardadas
- ❌ **Sin seguridad admin**: Cualquiera con la URL puede editar precios

**Para más detalles:** Lee [docs/situacion_real_y_roadmap.md](docs/situacion_real_y_roadmap.md)

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js 18+ 
- npm (incluido con Node.js)

### Instalación

**📚 Guías detalladas por sistema operativo:**
- 🪟 **Windows:** [docs/instalacion_windows.md](docs/instalacion_windows.md) ← Guía paso a paso
- 🍎 **macOS:** [docs/instalacion.md](docs/instalacion.md#-macos)
- 🐧 **Linux:** [docs/instalacion.md](docs/instalacion.md#-linux)

**Instalación rápida (todos los sistemas):**

```bash
# 1. Instalar Node.js desde https://nodejs.org/ (versión LTS)

# 2. Instalar dependencias (solo la primera vez)
npm install

# 3. Iniciar servidor
npm run dev
```

**O usa los scripts automáticos:**

- **Windows:** Doble click en `start-local.bat`
- **macOS/Linux:** Ejecutar `./start-local.sh`

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

La app redirige a `/es` (Español) por defecto.

### 🔄 Scripts de Inicio

Incluimos scripts automáticos para **todos los sistemas operativos** que:
- ✅ Verifican que Node.js y npm estén instalados
- ✅ Instalan dependencias automáticamente si no existen
- ✅ Detectan y liberan puertos ocupados
- ✅ Muestran URLs claras para acceder

#### Windows

**Uso local (solo tu PC):**
```cmd
# Doble click en el archivo o ejecutar en CMD:
start-local.bat
```

**Con acceso de red (celular/tablet en misma WiFi):**
```cmd
start-server.bat
```

**PowerShell (alternativo):**
```powershell
# Click derecho → "Ejecutar con PowerShell"
start-local.ps1
start-server.ps1
```

#### macOS / Linux

**Uso local (solo tu computadora):**
```bash
./start-local.sh
```

**Con acceso de red (celular/tablet en misma WiFi):**
```bash
./start-server.sh
```

#### Reinicio Completo (macOS/Linux)

Si tienes problemas con dependencias o builds corruptos:

```bash
./reload.sh
```

Este script limpia todo y reinstala desde cero.

⚠️ **Nota:** Los scripts de Windows (.bat) ya incluyen toda la funcionalidad necesaria.

## 📁 Estructura del Proyecto

```
arturito_compras/
├── app/
│   └── [locale]/              # Rutas localizadas (ES/PT)
│       ├── page.tsx           # Home: Lista de compras
│       ├── compare/page.tsx   # Comparación de precios
│       ├── optimize/page.tsx  # Optimización multi-tienda
│       └── admin/             # 🆕 Módulo administrativo
│           ├── page.tsx       # Panel admin principal
│           └── layout.tsx     # Layout del admin
├── components/
│   ├── Navigation.tsx         # Navegación con hamburger menu
│   ├── FloatingCart.tsx       # 🆕 Carrito flotante tipo app
│   ├── CategoryBar.tsx        # 🆕 Grid de categorías
│   ├── LocationSelector.tsx   # 🆕 Selector de ubicación
│   ├── ProductSearch.tsx      # Búsqueda con drill-down
│   ├── CartPanel.tsx          # Panel del carrito
│   ├── CompareView.tsx        # Vista de comparación
│   ├── DetailedCompare.tsx    # Comparación 1v1
│   ├── OptimizeView.tsx       # Vista de optimización
│   └── admin/                 # 🆕 Componentes del admin
│       ├── ItemsManager.tsx   # Gestión de items y precios
│       └── ProductsManager.tsx # Gestión de productos
├── lib/
│   ├── data.ts               # Carga de datos JSON
│   ├── pricing.ts            # Algoritmos de pricing
│   ├── geolocation.ts        # 🆕 Cálculo de distancia
│   └── types.ts              # Tipos TypeScript
├── store/
│   ├── cart-store.ts         # Estado del carrito (Zustand)
│   └── location-store.ts     # 🆕 Estado de ubicación
├── messages/                 # Traducciones i18n
│   ├── es.json              # Español (145+ keys)
│   └── pt.json              # Portugués (145+ keys)
├── public/mocks/            # 📊 Datos estáticos (JSON)
│   ├── catalog.json         # 39 productos, 12 categorías
│   ├── items.json           # ~108 items con precios
│   ├── chains.json          # 7 cadenas de supermercados
│   ├── locations.json       # 10 ubicaciones en Ourense
│   ├── prices.json          # (legacy)
│   └── stores.json          # (legacy)
├── docs/                    # 📚 Documentación
│   ├── situacion_real_y_roadmap.md  # 🆕 Explicación completa
│   ├── resumen_ejecutivo.md         # 🆕 Resumen ejecutivo
│   ├── guia_uso_simple.md           # 🆕 Guía para no técnicos
│   ├── estado_actual.md             # Estado técnico detallado
│   └── admin_module.md              # Doc del módulo admin
├── start-local.sh           # Script para desarrollo local
├── start-server.sh          # Script para acceso en red
└── reload.sh                # Script de reinicio completo
```

## 🎯 Usage

### 1. Create Your Shopping List

- Use the search bar to find products (works in Spanish and Portuguese)
- Add products with desired quantities
- See your cart update in real-time

### 2. Compare Prices

- Click "Comparar precios" to see totals for each supermarket
- View coverage (how many products each store has)
- See which products are missing in each store
- Identify the best single-store option

### 3. Optimize Your Shopping

- Split your shopping across 2 or 3 stores to save more
- Toggle penalty option to include extra costs (€2 per additional store)
- See detailed shopping plan by store
- Compare savings vs single-store option

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Internationalization**: next-intl
- **Data**: Local JSON files (no backend)

## 📊 Datos Actuales

Los datos están en archivos JSON y deben actualizarse manualmente:

- **39 productos** en 12 categorías (🥩 Carnes, 🍞 Panadería, 🥤 Bebidas, etc.)
- **~108 variantes** (diferentes marcas: Hacendado, Campofrío, Puleva, etc.)
- **6 supermercados**: Mercadona, Lidl, Gadis, Eroski, Carrefour, Alcampo
- **10 ubicaciones** en Ourense con coordenadas GPS reales
- **Precios reales** tomados manualmente en diciembre 2024
- **Traducciones completas** en Español y Portugués

### Cómo Actualizar Precios

1. Ir a `http://localhost:3000/es/admin`
2. Buscar y editar productos
3. Descargar JSON actualizado
4. Reemplazar archivo en `public/mocks/items.json`
5. Reiniciar aplicación

**Ver guía completa:** [docs/guia_uso_simple.md](docs/guia_uso_simple.md)

## 🌐 Language Switching

Toggle between Spanish (ES) and Portuguese (PT) using the language selector in the header. All UI text and product names are translated.

## 🔧 Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🚀 Roadmap a Producción

### Fase 1: Fundamentos (2-3 meses) 🔴 CRÍTICO
- Backend con base de datos (PostgreSQL/MongoDB)
- Sistema de scraping automático de precios
- Hosting en la nube (Vercel/AWS)
- **Resultado:** App en internet con precios actualizados automáticamente

### Fase 2: Usuarios (1-2 meses) 🟡 IMPORTANTE
- Sistema de registro/login
- Listas guardadas y favoritas
- Seguridad del módulo admin
- **Resultado:** Usuarios pueden crear cuentas

### Fase 3: Expansión (2-3 meses) 🟢 CRECIMIENTO
- Ampliar a 200+ productos
- Más supermercados (Aldi, Froiz, Condis)
- Múltiples ciudades (Vigo, Santiago, A Coruña)
- **Resultado:** Cobertura completa de Galicia

### Fase 4: Avanzado (2-3 meses) 🔵 DIFERENCIACIÓN
- Alertas de bajadas de precio
- Listas inteligentes con sugerencias
- Información nutricional
- Modo offline (PWA)
- **Resultado:** Funcionalidades únicas

### Fase 5: Monetización (1-2 meses) 💰 NEGOCIO
- Plan Premium (€2.99/mes)
- Alianzas con supermercados
- Sistema de analytics
- **Resultado:** Modelo sostenible

**Tiempo total estimado:** 8-13 meses

**Documentación completa del roadmap:** [docs/situacion_real_y_roadmap.md](docs/situacion_real_y_roadmap.md)

## 🎨 Design Philosophy

- Clean, modern consumer app aesthetic
- Clear visual hierarchy and feedback
- Responsive across all device sizes
- Accessible and user-friendly
- Direct, helpful messaging

## 📚 Documentación

### Para Personas No Técnicas
- 📖 **[Situación Real y Roadmap](docs/situacion_real_y_roadmap.md)** - Explicación completa del proyecto, qué funciona y qué no
- 📊 **[Resumen Ejecutivo](docs/resumen_ejecutivo.md)** - Resumen de una página para stakeholders
- 🎯 **[Guía de Uso Simple](docs/guia_uso_simple.md)** - Cómo usar la app y actualizar precios

### Para Desarrolladores
- 🔧 **[Estado Actual Técnico](docs/estado_actual.md)** - Documentación técnica completa (v0.3.0)
- ⚙️ **[Módulo Admin](docs/admin_module.md)** - Documentación del módulo administrativo
- 📝 **[Initial Prompt](docs/initial_prompt.md)** - Prompt original del proyecto

## 🤝 Contribuir

Este es un proyecto en desarrollo activo. Si quieres contribuir:

1. Lee la documentación en `/docs/`
2. Revisa el roadmap para entender hacia dónde vamos
3. Contacta al equipo de desarrollo

## 📄 Licencia

MIT - Proyecto en desarrollo

---

**Versión actual:** 0.3.0 (Prototipo Funcional)  
**Última actualización:** 2 de Marzo de 2026  
**Estado:** En desarrollo - No listo para producción

Built with ❤️ for smart shoppers in Galicia 🇪🇸

