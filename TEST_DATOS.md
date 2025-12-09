# Script de Prueba - Datos Meteorológicos

Este script te ayuda a poblar la base de datos con datos de prueba para el dashboard.

## 🚀 Opción 1: Crear datos de prueba manualmente

Abre una terminal Python en el directorio del proyecto:

```python
from app import app, db
from database import Estacion, Medicion
from datetime import datetime, timedelta
import random

with app.app_context():
    # Crear estaciones de prueba (si no existen)
    estaciones_data = [
        {
            'nombre': 'Centro Cívico',
            'ubicacion': 'Centro de Tijuana',
            'latitud': 32.5149,
            'longitud': -117.0382,
            'activa': True
        },
        {
            'nombre': 'Zona Río',
            'ubicacion': 'Avenida Paseo de los Héroes',
            'latitud': 32.5300,
            'longitud': -117.0500,
            'activa': True
        },
        {
            'nombre': 'Playas',
            'ubicacion': 'Playa Tijuana',
            'latitud': 32.5400,
            'longitud': -117.1500,
            'activa': True
        },
        {
            'nombre': 'Otay',
            'ubicacion': 'Otay, Tijuana',
            'latitud': 32.4500,
            'longitud': -116.9500,
            'activa': True
        }
    ]
    
    # Crear estaciones
    for data in estaciones_data:
        estacion_existente = Estacion.query.filter_by(nombre=data['nombre']).first()
        if not estacion_existente:
            estacion = Estacion(**data)
            db.session.add(estacion)
    
    db.session.commit()
    
    # Obtener todas las estaciones
    estaciones = Estacion.query.all()
    
    # Crear mediciones para los últimos 7 días
    ahora = datetime.utcnow()
    for i in range(7):  # 7 días
        fecha = ahora - timedelta(days=i)
        for hora in range(0, 24, 3):  # Cada 3 horas
            fecha_medicion = fecha.replace(hour=hora, minute=0, second=0)
            
            for estacion in estaciones:
                # Generar datos realistas con variación
                temp_base = 25 + random.gauss(0, 5)
                temp = max(-10, min(50, temp_base))
                
                humedad = max(20, min(100, 65 + random.gauss(0, 15)))
                presion = max(1000, min(1030, 1013 + random.gauss(0, 5)))
                velocidad_viento = max(0, 10 + random.gauss(0, 3))
                
                medicion = Medicion(
                    estacion_id=estacion.id,
                    fecha_hora=fecha_medicion,
                    temperatura=round(temp, 1),
                    humedad=round(humedad, 1),
                    presion=round(presion, 2),
                    velocidad_viento=round(velocidad_viento, 1),
                    direccion_viento=random.choice(['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO']),
                    precipitacion=round(random.uniform(0, 2), 2) if random.random() > 0.7 else 0
                )
                db.session.add(medicion)
    
    db.session.commit()
    print("✅ Datos de prueba creados exitosamente")
    print(f"   - {len(estaciones)} estaciones")
    print(f"   - Múltiples mediciones por estación en los últimos 7 días")
```

## 🌐 Opción 2: Usar cURL para simular una estación

### Enviar un dato desde una estación (simular lectura de sensor)

```bash
curl -X POST http://localhost:5000/api/datos \
  -H "Content-Type: application/json" \
  -d '{
    "estacion_id": 1,
    "temperatura": 28.5,
    "humedad": 65.3,
    "presion": 1013.25,
    "velocidad_viento": 12.5,
    "direccion_viento": "NE",
    "precipitacion": 0.0
  }'
```

## 📡 Opción 3: Script Python para simular una estación

Crea un archivo `test_estacion.py`:

```python
import requests
import json
import random
import time
from datetime import datetime

# URL del servidor
URL_API = "http://localhost:5000/api/datos"
ESTACION_ID = 1

def simular_mediciones(num_datos=10, intervalo=5):
    """
    Simula mediciones de una estación meteorológica
    
    Args:
        num_datos: Número de mediciones a enviar
        intervalo: Segundos entre mediciones
    """
    for i in range(num_datos):
        # Generar datos realistas
        temperatura = 20 + random.gauss(0, 3)  # Alrededor de 20°C
        humedad = 60 + random.gauss(0, 10)     # Alrededor de 60%
        presion = 1013 + random.gauss(0, 2)    # Alrededor de 1013 mb
        velocidad_viento = max(0, 10 + random.gauss(0, 3))
        
        datos = {
            "estacion_id": ESTACION_ID,
            "temperatura": round(temperatura, 1),
            "humedad": round(humedad, 1),
            "presion": round(presion, 2),
            "velocidad_viento": round(velocidad_viento, 1),
            "direccion_viento": random.choice(['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO']),
            "precipitacion": 0.0
        }
        
        try:
            respuesta = requests.post(URL_API, json=datos)
            timestamp = datetime.now().strftime("%H:%M:%S")
            
            if respuesta.status_code == 200:
                resultado = respuesta.json()
                print(f"[{timestamp}] ✅ Envío exitoso")
                print(f"   Temp: {datos['temperatura']}°C | Humedad: {datos['humedad']}%")
            else:
                print(f"[{timestamp}] ❌ Error: {respuesta.status_code}")
                print(f"   {respuesta.text}")
        
        except Exception as e:
            print(f"[{timestamp}] ❌ Error de conexión: {e}")
        
        if i < num_datos - 1:
            print(f"   Esperando {intervalo}s antes del siguiente envío...\n")
            time.sleep(intervalo)

if __name__ == "__main__":
    print("🚀 Iniciando simulación de estación meteorológica")
    print(f"   ID Estación: {ESTACION_ID}")
    print(f"   URL: {URL_API}\n")
    
    simular_mediciones(num_datos=20, intervalo=10)
    
    print("\n✅ Simulación completada")
    print("   Revisa el dashboard en: http://localhost:5000/dashboard")
```

Ejecuta con:
```bash
python test_estacion.py
```

## 🔍 Verificar datos en el dashboard

1. Abre el navegador: `http://localhost:5000/dashboard`
2. Deberías ver:
   - Marcadores en el mapa de Tijuana
   - Gráficos actualizados con los datos
   - Tabla con mediciones recientes
   - Métricas de temperatura máxima/mínima

## 📊 Verificar datos con API

### Obtener todas las estaciones
```bash
curl http://localhost:5000/api/estaciones | python -m json.tool
```

### Obtener datos de los últimos 7 días
```bash
curl "http://localhost:5000/api/datos?desde=2025-12-01&hasta=2025-12-07" | python -m json.tool
```

### Obtener datos de una estación específica
```bash
curl "http://localhost:5000/api/estaciones/1" | python -m json.tool
```

---

**Nota**: Todos estos scripts y comandos asumen que el servidor Flask está corriendo en `http://localhost:5000`
