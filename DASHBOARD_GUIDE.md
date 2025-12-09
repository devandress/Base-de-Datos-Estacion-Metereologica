# Guía de Uso - Dashboard Meteorológico Avanzado

## 📋 Descripción

Se ha creado una interfaz avanzada para el sistema meteorológico de Tijuana con:

- **Mapa interactivo** (Leaflet.js) con marcadores de estaciones
- **Gráficos temporales** (temperatura, humedad, presión, viento)
- **Panel lateral** con lista de estaciones y leyenda de colores
- **Filtros avanzados** por fecha y estación
- **Tabla de datos detallados** con información en tiempo real
- **Diseño responsivo** y moderno con gradientes

## 🚀 Cómo Iniciar

### 1. Activar el entorno virtual
```bash
cd /home/andy/Escritorio/meteorologico_tj
source met/bin/activate
```

### 2. Ejecutar la aplicación
```bash
python3 app.py
```

La aplicación estará disponible en: **http://localhost:5000**

### 3. Acceder al dashboard
- **Página principal**: http://localhost:5000/
- **Dashboard avanzado**: http://localhost:5000/dashboard

## 📁 Archivos Creados/Modificados

### Templates (HTML)
- **`templates/dashboard.html`** - Nueva interfaz con mapa y gráficos
  - Mapa interactivo con Leaflet
  - Panel lateral con estaciones
  - Tabs con gráficos (temperatura, humedad, presión, viento)
  - Tabla de datos detallados
  - Filtros por fecha y estación

### JavaScript
- **`static/js/dashboard.js`** - Lógica del dashboard
  - Inicialización del mapa
  - Actualización de marcadores
  - Generación de gráficos con Chart.js
  - Manejo de filtros
  - Actualización automática cada 60 segundos

### Estilos
- **`static/css/style.css`** - Estilos completamente rediseñados
  - Gradientes y sombras modernas
  - Tarjetas personalizadas
  - Colores por temperatura
  - Diseño responsivo

### Backend
- **`app.py`** - Actualizado con nuevas rutas y endpoints
  - Ruta `/dashboard` para la nueva interfaz
  - Endpoint `/api/datos` mejorado (GET/POST)
  - Endpoint `/api/estaciones` con datos actuales
  - Endpoint `/api/estaciones/<id>` para detalles
- **`database.py`** - Corregido (Boolean, ForeignKey)

## 🛠️ Características del Dashboard

### Mapa Interactivo
- Visualización de todas las estaciones
- Marcadores con código de color según temperatura
- Popups con información al hacer clic
- Zoom y navegación fluida

### Gráficos Temporales
- Temperatura: Líneas con gradiente
- Humedad: Porcentaje relativo
- Presión: Variación atmosférica
- Viento: Velocidad en km/h
- Comparación entre múltiples estaciones

### Filtros
- Rango de fechas personalizado
- Filtro por estación específica
- Botones para aplicar y reiniciar filtros

### Tabla de Datos
- Información detallada de cada medición
- Ordenable por fecha
- Primeras 50 registros mostrados
- Colores de temperatura en badges

## 📊 Colores por Temperatura

| Rango | Color |
|-------|-------|
| < 5°C | Azul Oscuro |
| 5-15°C | Celeste |
| 15-25°C | Oro |
| 25-35°C | Naranja |
| > 35°C | Rojo |

## 🔌 API Endpoints

### GET /api/estaciones
Obtiene lista de todas las estaciones con datos actuales.

**Respuesta:**
```json
[
  {
    "id": 1,
    "nombre": "Estación Centro",
    "ubicacion": "Centro Tijuana",
    "latitud": 32.5149,
    "longitud": -117.0382,
    "activa": true,
    "temperatura_actual": 22.5,
    "humedad_actual": 65.0,
    "presion_actual": 1013.25,
    "velocidad_viento_actual": 8.5,
    "ultima_actualizacion": "2025-12-07T10:30:00"
  }
]
```

### GET /api/datos
Consulta datos históricos con filtros opcionales.

**Parámetros:**
- `desde`: Fecha inicial (YYYY-MM-DD)
- `hasta`: Fecha final (YYYY-MM-DD)
- `estacion_id`: ID de estación específica

**Ejemplo:**
```
GET /api/datos?desde=2025-12-01&hasta=2025-12-07&estacion_id=1
```

### POST /api/datos
Recibe nuevos datos de una estación.

**Payload:**
```json
{
  "estacion_id": 1,
  "temperatura": 22.5,
  "humedad": 65.0,
  "presion": 1013.25,
  "velocidad_viento": 8.5,
  "direccion_viento": "NE",
  "precipitacion": 0.0
}
```

## 🌐 Tecnologías Utilizadas

### Frontend
- **Leaflet.js** - Mapas interactivos
- **Chart.js** - Gráficos
- **Bootstrap 5** - Framework CSS
- **Font Awesome** - Iconos

### Backend
- **Flask** - Framework web
- **Flask-SQLAlchemy** - ORM
- **Flask-CORS** - Cors para APIs

## 📝 Notas

- Los datos se actualizan automáticamente cada 60 segundos
- Los gráficos mostran hasta 50 puntos de datos
- El mapa se centra en Tijuana, BC (32.5149, -117.0382)
- Se requiere que las estaciones tengan coordenadas (latitud/longitud) para aparecer en el mapa

## ⚠️ Requisitos

- Python 3.10+
- Conexión a internet (para CDN de librerías)
- Navegador moderno (Chrome, Firefox, Edge)

## 🔧 Configuración

Para cambiar el puerto o host, edita `app.py`:
```python
app.run(host='0.0.0.0', port=5000, debug=True)
```

Para cambiar el centro del mapa en `static/js/dashboard.js`:
```javascript
map = L.map('map').setView([32.5149, -117.0382], 12);
```

## 📞 Soporte

Si tienes problemas:
1. Verifica que el entorno virtual esté activado
2. Comprueba que todas las dependencias están instaladas
3. Asegúrate de que el puerto 5000 no esté en uso
4. Revisa la consola de errores del navegador (F12)
