# 🌤️ Sistema Meteorológico Tijuana - Dashboard Avanzado

Una interfaz web moderna y profesional para monitorear datos meteorológicos en tiempo real con mapa interactivo, gráficos dinámicos y análisis detallados.

![Version](https://img.shields.io/badge/version-2.0-blue)
![Status](https://img.shields.io/badge/status-✅%20COMPLETADO-green)
![License](https://img.shields.io/badge/license-MIT-brightgreen)

## 🎯 ¿Qué es esto?

Un sistema completo para:
- 📊 **Monitorear** estaciones meteorológicas en Tijuana
- 🗺️ **Visualizar** datos en un mapa interactivo
- 📈 **Analizar** tendencias con gráficos dinámicos
- 📱 **Acceder** desde cualquier dispositivo
- 🔄 **Recibir** datos en tiempo real de sensores

## ✨ Características Principales

### 🗺️ Mapa Interactivo
- Mapa de Tijuana con marcadores de estaciones
- Código de colores según temperatura
- Popups con información detallada
- Zoom y navegación intuitiva

### 📊 Gráficos Dinámicos
- Temperatura histórica
- Humedad relativa
- Presión barométrica
- Velocidad del viento

### 🎨 Interfaz Moderna
- Diseño responsivo (mobile/tablet/desktop)
- Colores gradientes profesionales
- Sidebar con listado de estaciones
- Filtros avanzados por fecha y estación

### ⚡ Actualización en Tiempo Real
- API REST para recibir datos de sensores
- Dashboard actualiza cada minuto automáticamente
- Tabla con últimos 50 registros
- Métricas actualizadas constantemente

## 🚀 Inicio Rápido

### 1. Activar entorno virtual
```bash
cd /home/andy/Escritorio/meteorologico_tj
source met/bin/activate
```

### 2. Ejecutar servidor
```bash
python app.py
```

### 3. Abrir navegador
```
http://localhost:5000/dashboard
```

¡Listo! Ya tienes el dashboard funcionando.

## 📁 Estructura del Proyecto

```
meteorologico_tj/
├── app.py                    # Aplicación Flask principal
├── database.py               # Modelos de base de datos
│
├── templates/
│   ├── index.html           # Página principal
│   └── dashboard.html       # ⭐ Dashboard avanzado
│
├── static/
│   ├── css/
│   │   └── style.css        # Estilos
│   ├── js/
│   │   ├── app.js           # Lógica página principal
│   │   └── dashboard.js     # ⭐ Lógica dashboard
│   └── img/
│
├── RESUMEN.md               # Este archivo (resumen rápido)
├── DASHBOARD_GUIA.md        # Guía de uso completa
├── TEST_DATOS.md            # Scripts de prueba
├── ARQUITECTURA.md          # Diagrama técnico
└── verificar.sh             # Script de verificación
```

## 🎨 Código de Colores

| Color | Rango | Significado |
|-------|-------|-------------|
| 🔵 Azul Oscuro | < 5°C | Muy frío |
| 🔵 Celeste | 5-15°C | Frío |
| 🟡 Amarillo | 15-25°C | Templado |
| 🟠 Naranja | 25-35°C | Cálido |
| 🔴 Rojo | > 35°C | Muy caliente |

## 🔌 API Endpoints

### Recibir datos de una estación
```bash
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

### Consultar datos históricos
```bash
GET /api/datos?desde=2025-12-01&hasta=2025-12-07&estacion_id=1
```

### Obtener estaciones
```bash
GET /api/estaciones
```

### Detalles de una estación
```bash
GET /api/estaciones/<id>
```

Más endpoints disponibles en `DASHBOARD_GUIA.md`

## 📚 Documentación

| Archivo | Descripción |
|---------|-------------|
| **RESUMEN.md** | Vista rápida de todo (este archivo) |
| **DASHBOARD_GUIA.md** | Guía completa de uso del dashboard |
| **TEST_DATOS.md** | Scripts para generar datos de prueba |
| **ARQUITECTURA.md** | Diagrama técnico y flujos de datos |
| **Backend.md** | Documentación original del proyecto |

Lee cualquiera con:
```bash
cat RESUMEN.md
less DASHBOARD_GUIA.md
```

## 🧪 Probar con Datos

### Opción 1: Generar datos de prueba (Python)
```bash
python -c "
from app import app, db
from database import Estacion, Medicion
from datetime import datetime, timedelta
import random

with app.app_context():
    # Ver TEST_DATOS.md para código completo
"
```

### Opción 2: Script de simulación
```bash
# Ver TEST_DATOS.md para crear test_estacion.py
python test_estacion.py
```

### Opción 3: Enviar manualmente con cURL
```bash
curl -X POST http://localhost:5000/api/datos \
  -H "Content-Type: application/json" \
  -d '{
    "estacion_id": 1,
    "temperatura": 25.5,
    "humedad": 60,
    "presion": 1013.25,
    "velocidad_viento": 10
  }'
```

## 🛠️ Tecnologías

### Backend
- **Framework**: Flask (Python)
- **Base de Datos**: SQLite + SQLAlchemy ORM
- **API**: REST con JSON

### Frontend
- **HTML5** + **CSS3** + **JavaScript**
- **Bootstrap 5.1.3**: Framework CSS
- **Leaflet.js**: Mapas interactivos
- **Chart.js**: Gráficos de datos
- **Font Awesome**: Iconos

## 📈 Flujo de Funcionamiento

```
Sensor/Estación (Raspberry Pi, Arduino, etc.)
         ↓
    HTTP POST /api/datos
         ↓
  Flask recibe y valida
         ↓
  Guarda en SQLite
         ↓
 Dashboard obtiene datos
         ↓
Chart.js y Leaflet.js visualizan
         ↓
Usuario ve en navegador
```

## ⚙️ Configuración

### Cambiar puerto
En `app.py`:
```python
app.run(host='0.0.0.0', port=5000, debug=True)  # Cambiar 5000
```

### Cambiar centro del mapa
En `static/js/dashboard.js`:
```javascript
map = L.map('map').setView([32.5149, -117.0382], 12);
// Cambiar [lat, lon]
```

### Cambiar intervalo de actualización
En `static/js/dashboard.js`:
```javascript
setInterval(recargarDatos, 60000);  // 60000ms = 1 minuto
```

## 🐛 Solución de Problemas

### El mapa no carga
```
→ Verifica conexión a internet (usa CDN de Leaflet)
→ Abre consola del navegador (F12) para ver errores
```

### Los gráficos están vacíos
```
→ Asegúrate que hay datos en la BD
→ Usa TEST_DATOS.md para generar datos de prueba
→ Verifica el rango de fechas en los filtros
```

### Error "Address already in use"
```bash
# Encontrar proceso en puerto 5000
lsof -i :5000
# Matar proceso
kill -9 <PID>
```

## 📊 Ejemplos de Uso

### Caso 1: Monitorear una estación
1. Abre dashboard en navegador
2. Haz clic en el marcador del mapa
3. Ves detalles y datos históricos

### Caso 2: Analizar tendencias
1. Selecciona rango de fechas
2. Haz clic en "Aplicar"
3. Observa gráficos de tendencias

### Caso 3: Comparar múltiples estaciones
1. El dashboard muestra todas por defecto
2. Los gráficos muestran líneas comparativas
3. Usa filtros para enfocar

## 🎯 Próximas Mejoras

- [ ] Exportar datos a CSV/PDF
- [ ] Alertas cuando temperatura sale de rangos
- [ ] Pronóstico integrado
- [ ] Comparativa histórica (vs año pasado)
- [ ] Análisis de correlaciones
- [ ] Modo oscuro automático
- [ ] App móvil nativa
- [ ] Autenticación de usuarios
- [ ] Notificaciones por email

## 📞 Soporte

Para cualquier duda:
1. Lee la documentación en `.md` files
2. Revisa los scripts de ejemplo en `TEST_DATOS.md`
3. Consulta la arquitectura en `ARQUITECTURA.md`

## 📄 Licencia

MIT License - Libre para usar y modificar

## 👨‍💻 Autor

Creado con ❤️ para tu estación meteorológica de Tijuana

---

## ⚡ Inicio Rápido (TL;DR)

```bash
# 1. Entrar al proyecto
cd /home/andy/Escritorio/meteorologico_tj

# 2. Activar entorno
source met/bin/activate

# 3. Ejecutar servidor
python app.py

# 4. Abrir navegador
# → http://localhost:5000/dashboard

# 5. Generar datos de prueba (opcional)
# Ver TEST_DATOS.md
```

¡Listo! Tu dashboard está funcionando.

---

**Última actualización**: 7 de diciembre de 2025  
**Versión**: 2.0 (Dashboard Avanzado)  
**Estado**: ✅ Completado y funcional
