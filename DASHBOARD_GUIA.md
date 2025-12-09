# Dashboard Meteorológico Avanzado

Hemos creado una interfaz compleja y profesional para tu sistema meteorológico con un mapa interactivo y muchas funcionalidades.

## 🎯 Características Principales

### 1. **Mapa Interactivo**
- Utilizamos **Leaflet.js** para un mapa profesional y responsive
- Marcadores con código de colores según la temperatura actual
- Popups con información detallada de cada estación
- Zoom y navegación intuitiva
- Leyenda visual para interpretar las temperaturas

### 2. **Dashboard Completo**
- **Métricas principales**: Temperatura máxima y mínima del período
- **Gráficos en tiempo real**:
  - Temperatura (línea)
  - Humedad relativa (%)
  - Presión (mb)
  - Velocidad del viento (km/h)
- **Filtros avanzados**:
  - Rango de fechas (desde/hasta)
  - Por estación específica
  - Aplicar/Reiniciar

### 3. **Interfaz Moderna**
- Diseño responsivo (funciona en mobile, tablet y desktop)
- Colores gradientes y animaciones suaves
- Paleta de colores profesional
- Sidebar con listado de estaciones
- Reloj en tiempo real

### 4. **Tabla de Datos Detallados**
- Muestra los últimos 50 registros
- Información completa: temperatura, humedad, presión, viento
- Badges de temperatura con código de colores

## 📍 Estructura de Colores de Temperatura

| Rango | Color | Significado |
|-------|-------|-------------|
| < 5°C | Azul oscuro | Muy frío |
| 5-15°C | Celeste | Frío |
| 15-25°C | Amarillo/Oro | Templado |
| 25-35°C | Naranja | Cálido |
| > 35°C | Rojo | Muy caliente |

## 🚀 Acceso a la Aplicación

### Rutas Disponibles

1. **Página Principal**: `http://localhost:5000/`
   - Vista simple con estaciones activas y gráficos básicos
   
2. **Dashboard Avanzado**: `http://localhost:5000/dashboard`
   - **NUEVA** - Interfaz completa con mapa y análisis detallado

### API Endpoints

#### Obtener Estaciones
```
GET /api/estaciones
```
Retorna lista de todas las estaciones con últimos datos.

#### Obtener Datos (GET)
```
GET /api/datos?desde=2025-12-01&hasta=2025-12-07&estacion_id=1
```
Parámetros opcionales:
- `desde`: Fecha inicio (ISO format: YYYY-MM-DD)
- `hasta`: Fecha fin (ISO format: YYYY-MM-DD)
- `estacion_id`: ID de estación específica

#### Recibir Datos (POST)
```
POST /api/datos
Content-Type: application/json

{
  "estacion_id": 1,
  "temperatura": 28.5,
  "humedad": 65.3,
  "presion": 1013.25,
  "velocidad_viento": 12.5,
  "direccion_viento": "NE",
  "precipitacion": 0.0
}
```

#### Obtener Estación Específica
```
GET /api/estaciones/<id>
```

## 📁 Archivos Creados/Modificados

### Nuevos Archivos
- `templates/dashboard.html` - Interfaz completa del dashboard
- `static/js/dashboard.js` - Lógica del dashboard (mapas, gráficos, actualizaciones)

### Archivos Actualizados
- `static/css/style.css` - Estilos para la nueva interfaz
- `app.py` - Nuevas rutas y endpoints mejorados

## 🔧 Requisitos

### Dependencias Python (ya incluidas)
- Flask
- Flask-CORS
- Flask-SQLAlchemy
- SQLAlchemy

### Librerías JavaScript (CDN)
- Bootstrap 5.1.3
- Leaflet 1.7.1
- Chart.js
- Font Awesome 6.4.0

## 💻 Cómo Usar

### 1. Asegúrate que el servidor esté corriendo
```bash
python app.py
```

### 2. Accede a http://localhost:5000/dashboard

### 3. Interactúa con la interfaz
- **Haz clic en los marcadores del mapa** para ver detalles de estaciones
- **Ajusta las fechas** para filtrar datos
- **Selecciona una estación** para ver datos específicos
- **Cambia de tab** para ver diferentes gráficos
- **Usa el scroll** en la tabla de datos para ver más registros

## 📊 Información de Gráficos

Todos los gráficos se actualizan automáticamente al:
- Cambiar el rango de fechas
- Seleccionar una estación diferente
- Hacer clic en "Aplicar filtros"

Los gráficos muestran datos históricos con:
- Múltiples estaciones comparadas
- Tendencias temporales claras
- Puntos de datos interactivos

## ⚙️ Configuración

### Cambiar Centro del Mapa
En `static/js/dashboard.js`, línea ~70:
```javascript
map = L.map('map').setView([32.5149, -117.0382], 12);
```
Cambiar `[32.5149, -117.0382]` a tus coordenadas.

### Cambiar Rango Default de Fechas
En `static/js/dashboard.js`, función `establecerFechasDefault()`:
```javascript
const hace7dias = new Date(hoy.getTime() - 7 * 24 * 60 * 60 * 1000);
```

### Cambiar Intervalo de Actualización
En `static/js/dashboard.js`:
```javascript
setInterval(recargarDatos, 60000); // Cambiar 60000 (ms)
```

## 🐛 Solución de Problemas

### El mapa no carga
- Verifica conexión a internet (usa CDN de Leaflet)
- Comprueba que no hay errores en la consola del navegador

### Los gráficos no se actualizan
- Verifica que `/api/datos` devuelve datos válidos
- Comprueba las fechas en los filtros
- Revisa la consola del navegador para errores

### Datos no aparecen en la tabla
- Asegúrate que hay mediciones en la base de datos
- Verifica el rango de fechas seleccionado
- Comprueba que la estación está activa

## 📈 Próximas Mejoras Sugeridas

1. **Exportar datos** a CSV/PDF
2. **Alertas** cuando temperatura sale de rangos normales
3. **Pronóstico** integrado
4. **Comparativa histórica** (este año vs año pasado)
5. **Análisis de correlaciones** entre variables
6. **Modo oscuro** automático
7. **Guardado de preferencias** del usuario

---

**Última actualización**: 7 de diciembre de 2025
**Versión**: 2.0 (Dashboard avanzado)
