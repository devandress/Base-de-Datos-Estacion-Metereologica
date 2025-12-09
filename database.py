from flask_sqlalchemy import SQLAlchemy 
from datetime import datetime

db = SQLAlchemy()

class Estacion(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    ubicacion = db.Column(db.String(200))
    latitud = db.Column(db.Float)
    longitud = db.Column(db.Float)
    activa = db.Column(db.Boolean, default=True)
    fecha_registro = db.Column(db.DateTime, default=datetime.utcnow)
    ultima_conexion = db.Column(db.DateTime)

    # Relacion con los datos
    medicion = db.relationship('Medicion', backref = 'estacion', lazy=True)

class Medicion(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    estacion_id = db.Column(db.Integer, db.ForeignKey('estacion.id'), nullable=False)

    # Datos meteorologicos
    temperatura = db.Column(db.Float)  # C
    humedad = db.Column(db.Float)  # %
    presion = db.Column(db.Float)  # hPa
    velocidad_viento = db.Column(db.Float)  # km/h
    direccion_viento = db.Column(db.String(10))  # N, NE, E, S
    precipitacion = db.Column(db.Float)  # mm
    radiacion_solar = db.Column(db.Float)  # W/m2
    uv_index = db.Column(db.Float)

    #Metadatos
    fecha_hora = db.Column(db.DateTime, default=datetime.utcnow) 
    bateria = db.Column(db.Float) # Nivel de bateria de estacion
    señal = db.Column(db.Integer) # Calidad de señal (0-100)