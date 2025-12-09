# Arquitectura del Sistema Meteorológico - Dashboard Avanzado

## 📐 Diagrama de Flujo

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        NAVEGADOR DEL USUARIO                            │
│                                                                           │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                  Dashboard Avanzado (dashboard.html)             │  │
│  │                                                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐             │  │
│  │  │ Mapa        │  │ Gráficos    │  │ Tabla Datos  │             │  │
│  │  │ Interactivo │  │ (Chart.js)  │  │ Detallados   │             │  │
│  │  └────────┬────┘  └──────┬──────┘  └──────┬───────┘             │  │
│  │           │               │                │                       │  │
│  │           └───────────────┼────────────────┘                       │  │
│  │                           │                                       │  │
│  │                   ┌───────▼────────┐                             │  │
│  │                   │  dashboard.js  │                             │  │
│  │                   │ Lógica Frontend │                            │  │
│  │                   └───────┬────────┘                             │  │
│  │                           │                                       │  │
│  └───────────────────────────┼───────────────────────────────────────┘  │
│                              │                                          │
│                         HTTP/JSON                                       │
│                              │                                          │
└──────────────────────────────┼──────────────────────────────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                      SERVIDOR FLASK (app.py)                            │
│                                                                           │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                      RUTAS WEB                                    │  │
│  │  GET  /             → index.html (página principal)             │  │
│  │  GET  /dashboard    → dashboard.html (nueva interfaz)           │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                           │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                      API REST                                     │  │
│  │                                                                   │  │
│  │  POST /api/datos                → Recibir datos de sensores    │  │
│  │  GET  /api/datos?desde=...      → Consultar histórico          │  │
│  │  GET  /api/estaciones           → Obtener todas estaciones     │  │
│  │  GET  /api/estaciones/<id>      → Detalles estación específica │  │
│  │                                                                   │  │
│  └─────────────────┬──────────────────────────────────┬───────────┘  │
│                    │                                  │                │
│                    ▼                                  ▼                │
│         ┌──────────────────────┐         ┌──────────────────────┐   │
│         │ Base de Datos SQLite │         │  Base de Datos ORM   │   │
│         │   (meteorologia.db)  │         │  (SQLAlchemy Models) │   │
│         └──────────────────────┘         └──────────────────────┘   │
│                    │                                  │                │
└────────────────────┼──────────────────────────────────┼────────────────┘
                     │                                  │
                     └──────────────┬───────────────────┘
                                    │
                    ┌───────────────▼──────────────────┐
                    │  database.py                     │
                    │  - Modelos (Estacion, Medicion)  │
                    │  - Configuración SQLAlchemy      │
                    └────────────────────────────────────┘
```

## 📦 Estructura de Carpetas

```
meteorologico_tj/
│
├── app.py                          # Aplicación Flask principal
├── database.py                     # Modelos de datos y configuración BD
├── models.py                       # Modelos adicionales (si existen)
│
├── templates/                      # Plantillas HTML
│   ├── index.html                 # Página principal
│   └── dashboard.html             # ⭐ NUEVO - Dashboard avanzado
│
├── static/                         # Archivos estáticos
│   ├── css/
│   │   └── style.css              # Estilos (actualizado)
│   ├── js/
│   │   ├── app.js                 # Lógica página principal
│   │   └── dashboard.js           # ⭐ NUEVO - Lógica dashboard
│   └── img/                        # Imágenes
│
├── routes/                         # Rutas adicionales (si existen)
│   ├── api.py
│   └── web.py
│
├── services/                       # Servicios auxiliares
│   └── data_services.py
│
├── met/                            # Entorno virtual Python
│
├── DASHBOARD_GUIA.md              # ⭐ NUEVO - Guía de uso
├── TEST_DATOS.md                  # ⭐ NUEVO - Pruebas y datos
├── Backend.md
├── Instrucciones/
│   └── # Preparar raspberry pi.md
│
└── meteorologia.db                # Base de datos SQLite
```

## 🔄 Flujo de Datos

### 1. Recibir Datos de una Estación (POST)

```
Estación/Sensor (Raspberry Pi, Arduino, etc.)
           │
           ├─► HTTP POST /api/datos
           │   Content-Type: application/json
           │   {
           │     "estacion_id": 1,
           │     "temperatura": 28.5,
           │     "humedad": 65.3,
           │     "presion": 1013.25,
           │     "velocidad_viento": 12.5
           │   }
           │
           ▼
    Flask recibe POST
           │
           ▼
    Valida datos
           │
           ▼
    Crea Medicion en DB
           │
           ▼
    Actualiza Estacion (última conexión)
           │
           ▼
    Response: {"status": "success", "id": 123}
```

### 2. Consultar Datos (GET)

```
Dashboard (navegador)
           │
           ├─► GET /api/estaciones
           │   GET /api/datos?desde=X&hasta=Y
           │
           ▼
    Flask procesa queries
           │
           ▼
    SQLAlchemy consulta DB
           │
           ▼
    Retorna JSON
           │
           ▼
    JavaScript actualiza:
           ├─ Mapa (marcadores con colores)
           ├─ Gráficos (Chart.js)
           ├─ Tabla de datos
           └─ Métricas
```

## 🗄️ Modelos de Base de Datos

### Tabla: Estacion
```
id              INT (PRIMARY KEY)
nombre          VARCHAR
ubicacion       VARCHAR
latitud         FLOAT
longitud        FLOAT
activa          BOOLEAN
ultima_conexion DATETIME
created_at      DATETIME
```

### Tabla: Medicion
```
id                  INT (PRIMARY KEY)
estacion_id         INT (FOREIGN KEY → Estacion.id)
fecha_hora          DATETIME
temperatura         FLOAT
humedad             FLOAT
presion             FLOAT
velocidad_viento    FLOAT
direccion_viento    VARCHAR
precipitacion       FLOAT
created_at          DATETIME
```

## 🎨 Componentes Visuales

### Navbar
- Título con icono
- Reloj en tiempo real
- Botón Volver

### Sidebar (Desktop)
- Listado de estaciones
- Leyenda de colores de temperatura
- Estado (online/offline)
- Últimas mediciones

### Main Content
- **Filtros**: Rango de fechas, estación
- **Métricas**: Temp máxima/mínima
- **Mapa**: Leaflet con marcadores dinámicos
- **Gráficos**: 4 tabs (Temp, Humedad, Presión, Viento)
- **Tabla**: Datos detallados tabulares

### Colores Gradientes
```javascript
Frío:     #4169e1 → #0047ab (Azul oscuro)
Templado: #87ceeb → #4da6ff (Celeste)
Neutral:  #ffd700 → #ffb700 (Oro)
Cálido:   #ffa500 → #ff8c00 (Naranja)
Caliente: #ff6b6b → #ff4444 (Rojo)
```

## 🔌 Endpoints API Detallados

### POST /api/datos
**Función**: Recibir mediciones de estaciones
**Parámetros**: JSON en body
**Response**: 
```json
{
  "status": "success",
  "message": "Datos recibidos correctamente",
  "id": 123
}
```

### GET /api/datos
**Función**: Consultar histórico de mediciones
**Parámetros Query**:
- `desde` (opcional): YYYY-MM-DD
- `hasta` (opcional): YYYY-MM-DD
- `estacion_id` (opcional): ID de estación

**Response**:
```json
[
  {
    "id": 1,
    "estacion_id": 1,
    "estacion_nombre": "Centro Cívico",
    "fecha_hora": "2025-12-07T15:30:00",
    "temperatura": 28.5,
    "humedad": 65.3,
    "presion": 1013.25,
    "velocidad_viento": 12.5,
    "direccion_viento": "NE"
  }
]
```

### GET /api/estaciones
**Función**: Obtener lista de todas las estaciones
**Response**:
```json
[
  {
    "id": 1,
    "nombre": "Centro Cívico",
    "ubicacion": "Centro de Tijuana",
    "latitud": 32.5149,
    "longitud": -117.0382,
    "activa": true,
    "temperatura_actual": 28.5,
    "humedad_actual": 65.3,
    "presion_actual": 1013.25,
    "velocidad_viento_actual": 12.5,
    "ultima_actualizacion": "2025-12-07T15:30:00"
  }
]
```

### GET /api/estaciones/<id>
**Función**: Detalles de una estación específica
**Response**: Similar a /api/estaciones pero para una sola

## 📲 Tecnologías Utilizadas

### Backend
- **Framework**: Flask
- **Base de Datos**: SQLite + SQLAlchemy ORM
- **API**: REST JSON
- **CORS**: Flask-CORS (para múltiples orígenes)

### Frontend
- **HTML5** + **CSS3** + **JavaScript**
- **Bootstrap 5.1.3**: Framework CSS
- **Leaflet.js**: Mapas interactivos
- **Chart.js**: Gráficos de datos
- **Font Awesome**: Iconos

### Hosting
- **Desarrollo**: Flask desarrollo (debug=True)
- **Producción**: Waitress (servidor WSGI)
- **Port**: 5000 (configurable)

## 🚀 Cómo Ejecutar

```bash
# 1. Activar entorno virtual
source met/bin/activate

# 2. Instalar dependencias (si necesario)
pip install -r requierements.txt

# 3. Ejecutar servidor
python app.py

# 4. Abrir navegador
# Principal: http://localhost:5000
# Dashboard: http://localhost:5000/dashboard
```

## 📈 Flujo de Actualización Automática

```
Cada 60 segundos:
  └─► cargarEstaciones()
      ├─► Obtiene /api/estaciones
      ├─► Actualiza marcadores del mapa
      ├─► Actualiza listado sidebar
      └─► Recarga datos con cargarDatos()
          ├─► Obtiene /api/datos
          ├─► Actualiza gráficos
          ├─► Actualiza tabla
          └─► Actualiza métricas
```

## 🔐 Seguridad

- ✅ CORS habilitado para estaciones
- ✅ Validación de datos en endpoints
- ✅ Manejo de excepciones
- ⚠️ Secret key configurada
- ⚠️ Debug activado (¡deshabilitar en producción!)

---

**Última actualización**: 7 de diciembre de 2025
**Versión**: 2.0
