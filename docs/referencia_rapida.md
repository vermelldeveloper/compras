# ⚡ Referencia Rápida - Arturito Compras

**Última actualización:** 2 de Marzo de 2026

---

## 🎯 En 30 Segundos

**Arturito Compras** es una app web que compara precios de supermercados.

- ✅ **Funciona:** Puedes comparar precios y optimizar tu compra
- ❌ **Limitación:** Los precios deben actualizarse manualmente
- 🚀 **Estado:** Prototipo funcional, NO listo para público masivo

---

## 📊 Estado Actual vs Objetivo

| Aspecto | HOY (Prototipo) | OBJETIVO (12 meses) |
|---------|-----------------|---------------------|
| **Productos** | 39 productos | 200+ productos |
| **Ubicaciones** | Solo Ourense | Toda Galicia |
| **Precios** | Actualización manual | Automático diario |
| **Acceso** | Solo local | Internet público |
| **Usuarios** | Sin cuentas | Con registro/login |
| **Datos** | Archivos JSON | Base de datos |

---

## 🔗 URLs Importantes

```
App Principal:    http://localhost:3000
Módulo Admin:     http://localhost:3000/es/admin
Docs:             /docs/
```

---

## 📚 Documentación por Audiencia

### 👔 Stakeholders / Management
1. **[Resumen Ejecutivo](resumen_ejecutivo.md)** (5 min) ← EMPIEZA AQUÍ
2. **[Situación Real y Roadmap](situacion_real_y_roadmap.md)** (20 min) ← COMPLETO

### 👤 Usuarios / Operaciones
1. **[Guía de Uso Simple](guia_uso_simple.md)** (15 min) ← MANUAL

### 💻 Desarrolladores
1. **[Estado Actual Técnico](estado_actual.md)** (30 min) ← TÉCNICO
2. **[Módulo Admin](admin_module.md)** (15 min)

---

## ⚡ Inicio Rápido

### Como Usuario

```bash
# 1. Iniciar la app (pedir al equipo técnico)
./start-local.sh

# 2. Abrir en navegador
http://localhost:3000

# 3. Usar la app
- Buscar productos
- Agregar al carrito
- Comparar precios
- Optimizar compra
```

### Como Admin (Actualizar Precios)

```bash
# 1. Abrir módulo admin
http://localhost:3000/es/admin

# 2. Editar precios
- Buscar producto
- Click "Editar"
- Cambiar precio/stock/promo
- Click "Guardar"

# 3. Exportar cambios
- Click "Descargar JSON"
- Enviar archivo al equipo técnico
```

---

## 🚀 Roadmap Resumido

| Fase | Tiempo | Inversión | Resultado |
|------|--------|-----------|-----------|
| **1. Fundamentos** | 2-3 meses | €5-10k | App en internet + precios automáticos |
| **2. Usuarios** | 1-2 meses | €2-5k | Sistema de cuentas y listas guardadas |
| **3. Expansión** | 2-3 meses | €5-10k | 200+ productos, múltiples ciudades |
| **4. Avanzado** | 2-3 meses | €5-10k | Alertas, listas inteligentes, PWA |
| **5. Monetización** | 1-2 meses | €2-5k | Plan Premium, alianzas |

**Total:** 8-13 meses | €19-40k

---

## ✅ Checklist: ¿Está Listo para Producción?

### Backend y Datos
- [ ] Base de datos implementada
- [ ] Scraping automático funcionando
- [ ] Precios actualizándose diariamente
- [ ] Backup automático

### Infraestructura
- [ ] Hosting en la nube
- [ ] URL pública funcionando
- [ ] SSL/HTTPS configurado
- [ ] CDN para assets

### Usuarios
- [ ] Sistema de registro/login
- [ ] Recuperación de contraseña
- [ ] Listas guardadas
- [ ] Perfil de usuario

### Seguridad
- [ ] Autenticación del admin
- [ ] Rate limiting
- [ ] Logs de auditoría
- [ ] Protección CSRF/XSS

### Contenido
- [ ] 200+ productos
- [ ] Múltiples ciudades
- [ ] Imágenes de productos
- [ ] Información nutricional

### Negocio
- [ ] Sistema de pagos
- [ ] Plan Premium
- [ ] Analytics
- [ ] Términos de uso / Privacidad

**Progreso actual:** 2/24 ítems (8%)

---

## 🔑 Datos Clave

### Catálogo Actual
```
Productos:       39
Variantes:       ~108
Categorías:      12
Supermercados:   6 (Mercadona, Lidl, Gadis, Eroski, Carrefour, Alcampo)
Ubicaciones:     10 en Ourense
Idiomas:         2 (ES, PT)
```

### Stack Tecnológico
```
Frontend:        Next.js 14 + TypeScript + Tailwind CSS
Estado:          Zustand
i18n:            next-intl
Datos:           JSON estáticos (sin backend)
Hosting:         Local (no en internet)
```

### Archivos de Datos
```
/public/mocks/catalog.json    - Productos y categorías
/public/mocks/items.json      - Items con precios (EDITABLE)
/public/mocks/chains.json     - Cadenas de supermercados
/public/mocks/locations.json  - Ubicaciones con GPS
```

---

## 💰 Costos Estimados

### Desarrollo
```
Fase 1 (Backend):        €5,000-10,000
Fase 2 (Usuarios):       €2,000-5,000
Fase 3 (Expansión):      €5,000-10,000
Fase 4 (Avanzado):       €5,000-10,000
Fase 5 (Monetización):   €2,000-5,000
─────────────────────────────────────
TOTAL:                   €19,000-40,000
```

### Operación Mensual
```
HOY (local):             €0/mes
Fase 1 (básico):         €20-50/mes
Fase 3 (escalado):       €100-200/mes
Con monetización:        Autofinanciado
```

---

## 📞 Contactos Rápidos

### Documentación
- **Índice completo:** [docs/README.md](README.md)
- **Para no técnicos:** [docs/situacion_real_y_roadmap.md](situacion_real_y_roadmap.md)
- **Para técnicos:** [docs/estado_actual.md](estado_actual.md)

### Soporte
- **Equipo:** Arturito Compras
- **Docs:** `/docs/`
- **Proyecto:** `/Users/eduardoluttinger/development/arturito_compras/`

---

## 🐛 Problemas Comunes

### "No puedo agregar productos"
→ La app no está corriendo. Ejecutar `./start-local.sh`

### "Los precios no se actualizan"
→ Verificar que se reemplazó el JSON y se reinició la app

### "No puedo acceder al admin"
→ URL correcta: `http://localhost:3000/es/admin` (con `/es/`)

### "La página no carga"
→ Verificar que el puerto 3000 esté libre: `lsof -i :3000`

---

## ⚠️ Limitaciones Críticas

1. **Sin base de datos** - Datos en archivos locales
2. **Actualización manual** - Alguien debe actualizar precios
3. **Solo local** - No accesible desde internet
4. **Sin usuarios** - No hay cuentas ni listas guardadas
5. **Sin seguridad admin** - Cualquiera puede editar

**Estas limitaciones se resuelven en Fase 1 (2-3 meses)**

---

## 🎯 Próximos Pasos Inmediatos

### Esta Semana
1. [ ] Decidir: ¿Piloto o Producción?
2. [ ] Si producción: Aprobar presupuesto Fase 1
3. [ ] Contratar/asignar desarrollador backend

### Próximo Mes
1. [ ] Diseñar arquitectura de base de datos
2. [ ] Elegir proveedor de hosting
3. [ ] Planificar sistema de scraping
4. [ ] Definir ciudades prioritarias

### Próximos 3 Meses (Fase 1)
1. [ ] Implementar backend
2. [ ] Implementar scraping automático
3. [ ] Deploy en la nube
4. [ ] Testing con usuarios beta

---

## 📊 Métricas de Éxito

### Fase 1 (Fundamentos)
- App accesible 24/7 desde internet
- Precios actualizados cada 24h
- 99% uptime
- < 2 segundos tiempo de carga

### Fase 2 (Usuarios)
- 100 usuarios registrados
- 50% retención semanal
- 10 listas guardadas/usuario

### Fase 3 (Expansión)
- 200+ productos
- 3 ciudades cubiertas
- 1,000 usuarios activos

### Fase 5 (Monetización)
- 5% conversión a Premium
- €10,000/mes ingresos recurrentes
- Costos operativos cubiertos

---

## 🔍 Búsqueda Rápida

| Necesito... | Ver... |
|-------------|--------|
| Entender el proyecto | [Resumen Ejecutivo](resumen_ejecutivo.md) |
| Usar la app | [Guía de Uso - Parte 1](guia_uso_simple.md#-parte-1-usar-la-aplicación-como-usuario) |
| Actualizar precios | [Guía de Uso - Parte 2](guia_uso_simple.md#-parte-2-actualizar-precios-como-administrador) |
| Ver roadmap completo | [Situación Real - Roadmap](situacion_real_y_roadmap.md#-roadmap-de-prototipo-a-producción) |
| Info técnica | [Estado Actual Técnico](estado_actual.md) |
| Módulo admin | [Admin Module](admin_module.md) |

---

## 💡 Recordatorios Importantes

1. **Hacer backup** antes de editar JSONs
2. **Probar en desarrollo** antes de actualizar
3. **Documentar cambios** importantes
4. **Validar precios** antes de guardar
5. **No editar JSONs directamente** - usar el admin

---

**Versión:** 1.0  
**Próxima actualización:** Al completar Fase 1
