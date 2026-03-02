# 🛒 Guía de Uso Simple - Arturito Compras

**Para:** Personas no técnicas que quieren probar la aplicación  
**Fecha:** 2 de Marzo de 2026  
**Tiempo estimado:** 10-15 minutos

---

## 📱 Parte 1: Usar la Aplicación (Como Usuario)

### Paso 1: Abrir la Aplicación

1. Alguien del equipo técnico debe iniciar la aplicación en su computadora
2. Te darán una dirección web, algo como:
   - `http://localhost:3000` (si estás en la misma computadora)
   - `http://192.168.1.100:3000` (si estás en otra computadora o celular en la misma red)
3. Abre esa dirección en tu navegador (Chrome, Safari, Firefox)

**¿Qué verás?**
- Una pantalla de inicio con categorías de productos (🥩 Carnes, 🍞 Panadería, 🥤 Bebidas, etc.)
- Un buscador arriba
- Un carrito flotante en la esquina inferior derecha

---

### Paso 2: Agregar Productos a tu Lista

**Opción A: Buscar por Nombre**

1. Escribe en el buscador: "jamón" o "leche" o "arroz"
2. Verás una lista de productos que coinciden
3. Click en el botón **"+ Agregar"** del producto que quieres
4. El producto se agrega automáticamente con la marca más barata

**Opción B: Navegar por Categorías**

1. Click en una categoría (ej: 🥩 Carnes y Lácteos)
2. Verás todos los productos de esa categoría
3. Click en **"+ Agregar"** en los productos que quieras
4. Click en **"← Volver"** para regresar a las categorías

**Ejemplo práctico:**
```
Quiero comprar para la semana:
1. Busco "jamón" → Agrego "Jamón York"
2. Busco "leche" → Agrego "Leche Entera"
3. Click en 🍞 Panadería → Agrego "Pan de Molde"
4. Busco "arroz" → Agrego "Arroz Blanco"
```

---

### Paso 3: Ver y Editar tu Carrito

1. Click en el **carrito flotante** (esquina inferior derecha)
2. Se abre un panel lateral con tu lista

**Cosas que puedes hacer:**

- **Cambiar cantidad:** Click en los botones **+** o **-**, o escribe el número directamente
- **Cambiar marca:** Abre el menú desplegable y elige otra marca (ej: cambiar de Hacendado a Campofrío)
- **Eliminar producto:** Click en el botón **"🗑️ Eliminar"**
- **Cerrar panel:** Click en la **X** o fuera del panel

**Nota importante:** Cuando cambias de marca, el precio puede subir o bajar. La app te muestra el precio de cada marca.

---

### Paso 4: Comparar Precios entre Supermercados

1. Con productos en tu carrito, click en **"💰 Comparar Precios"**
2. Verás una pantalla con 6 supermercados:
   - Mercadona
   - Lidl
   - Gadis
   - Eroski
   - Carrefour
   - Alcampo

**Información que verás:**

- **Precio total** en cada supermercado
- **Cobertura:** Cuántos de tus productos tienen disponibles (ej: 4/5 = tienen 4 de 5 productos)
- **Mejor opción:** El supermercado con mejor precio aparece destacado en verde

**Funcionalidades extra:**

- **Ver detalles:** Click en **"Ver productos"** para ver qué productos tiene cada tienda y a qué precio
- **Cambiar marcas por tienda:** Dentro de cada tienda, puedes elegir marcas diferentes
- **Comparar 1 vs 1:** Click en **"Comparar 2 tiendas"** para ver producto por producto cuál es más barato

**Ejemplo:**
```
Mi lista: Jamón, Leche, Pan, Arroz

Resultados:
- Mercadona: €8.50 (tiene 4/4 productos) ← Mejor opción
- Lidl: €7.80 (tiene 4/4 productos) ← MÁS BARATO
- Gadis: €8.20 (tiene 3/4 productos) ← Falta el arroz
```

---

### Paso 5: Optimizar tu Compra (Comprar en Varias Tiendas)

1. Click en **"🎯 Optimizar Compra"**
2. Verás un plan de compra optimizado

**¿Qué hace la optimización?**

Busca la combinación de 2 o 3 supermercados donde comprar para gastar lo menos posible.

**Ejemplo:**
```
Opción 1: Comprar TODO en Lidl
- Total: €7.80

Opción 2: Comprar en 2 tiendas (OPTIMIZADO)
- Jamón en Lidl: €2.15
- Leche en Alcampo: €0.89
- Pan en Lidl: €1.20
- Arroz en Mercadona: €1.45
- Total: €5.69
- Ahorro: €2.11 (27%)
```

**Opciones:**

- **2 tiendas vs 3 tiendas:** Puedes elegir cuántas tiendas máximo quieres visitar
- **Penalización:** Activa esto si quieres considerar el costo de ir a varias tiendas (agrega €2 por cada tienda extra)

---

### Paso 6: Cambiar Idioma

1. Click en el selector de idioma arriba a la derecha
2. Elige entre:
   - 🇪🇸 **Español**
   - 🇵🇹 **Português**

Todo se traduce automáticamente: interfaz, nombres de productos, categorías.

---

## 🛠️ Parte 2: Actualizar Precios (Como Administrador)

### Paso 1: Entrar al Módulo Admin

1. En tu navegador, ve a: `http://localhost:3000/es/admin`
2. Verás una pantalla con dos pestañas:
   - **Items & Precios:** Para actualizar precios de productos
   - **Productos:** Para editar información de productos (sinónimos, unidades)

---

### Paso 2: Actualizar un Precio

**Ejemplo: El jamón Hacendado en Mercadona subió de €2.15 a €2.35**

1. Ve a la pestaña **"Items & Precios"**
2. En el buscador, escribe: "hacendado jamón" o "mercadona"
3. Busca en la tabla el item: "Jamón York Hacendado - Mercadona"
4. Click en el botón **"✏️ Editar"** de esa fila
5. Cambia el precio de `2.15` a `2.35`
6. Click en **"✓"** para guardar

**Verás:** El precio se actualiza en la tabla con un fondo amarillo (indica que hay cambios sin guardar)

---

### Paso 3: Marcar un Producto como Agotado

**Ejemplo: El arroz SOS en Gadis está agotado**

1. Busca el item: "Arroz SOS - Gadis"
2. Click en **"✏️ Editar"**
3. Desmarca la casilla **"En Stock"**
4. Click en **"✓"**

**Resultado:** Cuando alguien compare precios, Gadis aparecerá como que no tiene ese producto disponible.

---

### Paso 4: Agregar una Promoción

**Ejemplo: La leche Puleva en Lidl está en oferta a €0.79 (precio normal €0.95)**

1. Busca el item: "Leche Puleva - Lidl"
2. Click en **"✏️ Editar"**
3. Marca la casilla **"En Promoción"**
4. En el campo **"Precio Promo"**, escribe: `0.79`
5. (Opcional) Pon fecha de fin de promo: `2026-03-15`
6. Click en **"✓"**

**Resultado:** En la app principal, ese producto aparecerá con el precio promocional tachado y el precio normal al lado.

---

### Paso 5: Guardar los Cambios

**IMPORTANTE:** Los cambios que haces en el admin NO se guardan automáticamente en el sistema. Debes seguir estos pasos:

1. Cuando termines de editar todos los precios, click en **"📥 Descargar JSON"**
2. Se descargará un archivo llamado `items.json` a tu computadora
3. **Ahora necesitas ayuda técnica:**
   - Envía ese archivo a alguien del equipo técnico
   - Ellos deben reemplazar el archivo en `public/mocks/items.json`
   - Reiniciar la aplicación

**¿Por qué es así?**

Porque todavía no tenemos una base de datos. Los precios están guardados en archivos. En el futuro (Fase 1 del roadmap), esto será automático.

---

### Paso 6: Editar Sinónimos de Búsqueda

**Ejemplo: Quieres que cuando alguien busque "fiambre" también encuentre "jamón"**

1. Ve a la pestaña **"Productos"**
2. Busca el producto: "Jamón York"
3. Click en **"✏️ Editar"**
4. En el campo **"Sinónimos (ES)"**, verás algo como: `jamón york, jamón cocido, york`
5. Agrega: `, fiambre` al final
6. Resultado: `jamón york, jamón cocido, york, fiambre`
7. Click en **"✓ Guardar"**
8. Click en **"📥 Descargar JSON"**
9. Envía el archivo `catalog.json` al equipo técnico

---

## 🎯 Casos de Uso Comunes

### Caso 1: Actualización Semanal de Precios

**Situación:** Cada lunes quieres actualizar los precios que cambiaron.

**Proceso:**
1. Alguien del equipo va a los supermercados o revisa sus páginas web
2. Anota los precios que cambiaron en una hoja de cálculo
3. Entra al admin: `http://localhost:3000/es/admin`
4. Para cada precio que cambió:
   - Busca el producto
   - Edita el precio
   - Guarda
5. Descarga el JSON
6. Envía al equipo técnico para actualizar

**Tiempo estimado:** 30-60 minutos para actualizar 20-30 precios

---

### Caso 2: Agregar Promociones del Folleto

**Situación:** Mercadona sacó un folleto con ofertas de la semana.

**Proceso:**
1. Entra al admin
2. Para cada producto en oferta:
   - Busca el item de Mercadona
   - Edita
   - Marca "En Promoción"
   - Pon el precio promocional
   - Pon fecha de fin (ej: domingo)
   - Guarda
3. Descarga JSON
4. Actualiza el sistema

---

### Caso 3: Producto Agotado Temporalmente

**Situación:** Gadis no tiene arroz SOS esta semana.

**Proceso:**
1. Busca "Arroz SOS - Gadis"
2. Edita
3. Desmarca "En Stock"
4. Guarda y descarga JSON
5. Actualiza el sistema

**Cuando vuelva a tener stock:**
1. Repite el proceso pero MARCA "En Stock"

---

### Caso 4: Probar Diferentes Escenarios

**Situación:** Quieres ver cómo se comporta la app con diferentes precios.

**Proceso:**
1. Haz cambios en el admin
2. Descarga JSON
3. Actualiza el sistema
4. Prueba la app como usuario
5. Si no te gusta, puedes volver al JSON anterior (por eso es importante hacer backup)

---

## ⚠️ Errores Comunes y Soluciones

### Error 1: "No puedo agregar productos al carrito"

**Posible causa:** La aplicación no está corriendo.

**Solución:** Pide al equipo técnico que inicie la aplicación con `./start-local.sh`

---

### Error 2: "Los precios que cambié no se ven en la app"

**Posible causa:** No se actualizó el archivo JSON o no se reinició la aplicación.

**Solución:**
1. Verifica que descargaste el JSON después de editar
2. Confirma que el equipo técnico reemplazó el archivo
3. Confirma que reiniciaron la aplicación

---

### Error 3: "No puedo poner un precio promocional más alto que el normal"

**Es correcto:** El sistema no te deja porque no tiene sentido. Una promoción debe ser más barata.

**Solución:** Verifica que estás poniendo el precio correcto.

---

### Error 4: "La página admin no carga"

**Posible causa:** Escribiste mal la URL.

**Solución:** Verifica que sea exactamente: `http://localhost:3000/es/admin` (con `/es/` en el medio)

---

## 📊 Consejos y Mejores Prácticas

### ✅ Hacer Siempre

1. **Backup antes de editar:** Guarda una copia del JSON original antes de hacer cambios
2. **Probar después de actualizar:** Usa la app como usuario para verificar que todo funciona
3. **Documentar cambios grandes:** Si cambias muchos precios, anota qué hiciste y cuándo
4. **Validar precios:** Asegúrate de que los precios que pones son correctos (sin errores de tipeo)

### ❌ Evitar

1. **No editar el JSON directamente:** Usa siempre el admin, no abras el archivo con un editor de texto
2. **No hacer cambios sin descargar:** Si editas y cierras sin descargar, pierdes los cambios
3. **No poner precios absurdos:** El sistema valida, pero evita poner €0.01 o €999.99 sin querer
4. **No actualizar en producción sin probar:** Siempre prueba los cambios primero

---

## 🆘 ¿Necesitas Ayuda?

### Problemas Técnicos
- Contacta al equipo de desarrollo
- Proporciona: qué estabas haciendo, qué error viste, captura de pantalla

### Dudas sobre Precios
- Verifica en la página web del supermercado
- Consulta con el equipo de operaciones

### Sugerencias de Mejora
- Documenta qué te gustaría que fuera diferente
- Comparte con el equipo de producto

---

## 📚 Documentos Relacionados

- **Situación Real y Roadmap:** `/docs/situacion_real_y_roadmap.md` (explicación completa del proyecto)
- **Resumen Ejecutivo:** `/docs/resumen_ejecutivo.md` (resumen de una página)
- **Documentación Técnica:** `/docs/estado_actual.md` (para desarrolladores)
- **Módulo Admin Técnico:** `/docs/admin_module.md` (detalles técnicos del admin)

---

**Última actualización:** 2 de Marzo de 2026  
**Versión:** 1.0  
**Próxima actualización:** Cuando se implemente Fase 1 (base de datos automática)
