from flask import Flask, render_template, jsonify, request
from flask_cors import CORS
from database import db, Estacion, Medicion
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)  # Para permitir conexiones de las estaciones

# Configuracion de base de datos (SQLite)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///meteorologia.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'tu_clave_secreta_aqui'

# Inicializador base de datos
db.init_app(app)

# Crear tablas si no existen
with app.app_context():
    db.create_all()

# ========== RUTAS PARA LA PAGINA WEB ===========
@app.route('/')
def index():
    """Página inicial"""
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    """Dashboard avanzado con mapa y gráficos"""
    return render_template('dashboard.html')


# ===== API PARA RECIBIR DATOS DE ESTACIONES ======

@app.route('/api/datos', methods=['POST', 'GET'])
def recibir_datos():
    """Endpoint para recibir datos POST o consultar datos GET"""
    
    if request.method == 'POST':
        try:
            data = request.json

            if not data.get('estacion_id'):
                return jsonify({'error': 'ID de estacion requerido'}), 400
            
            # Actualizar última conexión de la estación
            estacion = Estacion.query.get(data['estacion_id'])
            if estacion:
                estacion.ultima_conexion = datetime.utcnow()

            # Crear nueva medición
            nueva_medicion = Medicion(
                estacion_id=data['estacion_id'],
                temperatura=data.get('temperatura'),
                humedad=data.get('humedad'),
                presion=data.get('presion'),
                velocidad_viento=data.get('velocidad_viento'),
                direccion_viento=data.get('direccion_viento'),
                precipitacion=data.get('precipitacion'),
            )

            db.session.add(nueva_medicion)
            db.session.commit()

            return jsonify({
                'status': 'success',
                'message': 'Datos recibidos correctamente',
                'id': nueva_medicion.id
            }), 200
        
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': str(e)}), 500
    
    else:  # GET request
        try:
            desde = request.args.get('desde')
            hasta = request.args.get('hasta')
            estacion_id = request.args.get('estacion_id')
            
            query = Medicion.query
            
            if estacion_id:
                query = query.filter_by(estacion_id=estacion_id)
            
            if desde:
                fecha_desde = datetime.fromisoformat(desde)
                query = query.filter(Medicion.fecha_hora >= fecha_desde)
            
            if hasta:
                fecha_hasta = datetime.fromisoformat(hasta)
                query = query.filter(Medicion.fecha_hora <= fecha_hasta)
            
            mediciones = query.order_by(Medicion.fecha_hora.desc()).all()
            
            resultado = []
            for medicion in mediciones:
                estacion = Estacion.query.get(medicion.estacion_id)
                resultado.append({
                    'id': medicion.id,
                    'estacion_id': medicion.estacion_id,
                    'estacion_nombre': estacion.nombre if estacion else 'Desconocida',
                    'fecha_hora': medicion.fecha_hora.isoformat(),
                    'temperatura': medicion.temperatura,
                    'humedad': medicion.humedad,
                    'presion': medicion.presion,
                    'velocidad_viento': medicion.velocidad_viento,
                    'direccion_viento': medicion.direccion_viento,
                })
            
            return jsonify(resultado), 200
        
        except Exception as e:
            return jsonify({'error': str(e)}), 500

@app.route('/api/estaciones', methods=['GET'])
def obtener_estaciones():
    """Obtener lista de estaciones con últimos datos"""
    try:
        estaciones = Estacion.query.all()
        resultado = []

        for est in estaciones:
            # Obtener última medición
            ultima_medicion = Medicion.query.filter_by(estacion_id=est.id)\
                .order_by(Medicion.fecha_hora.desc()).first()
            
            resultado.append({
                'id': est.id,
                'nombre': est.nombre,
                'ubicacion': est.ubicacion,
                'latitud': est.latitud,
                'longitud': est.longitud,
                'activa': est.activa,
                'temperatura_actual': ultima_medicion.temperatura if ultima_medicion else None,
                'humedad_actual': ultima_medicion.humedad if ultima_medicion else None,
                'presion_actual': ultima_medicion.presion if ultima_medicion else None,
                'velocidad_viento_actual': ultima_medicion.velocidad_viento if ultima_medicion else None,
                'ultima_actualizacion': ultima_medicion.fecha_hora.isoformat() if ultima_medicion else None,
            })
        
        return jsonify(resultado), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/estaciones/<int:estacion_id>', methods=['GET'])
def obtener_estacion(estacion_id):
    """Obtener detalles de una estación específica"""
    try:
        estacion = Estacion.query.get(estacion_id)
        
        if not estacion:
            return jsonify({'error': 'Estación no encontrada'}), 404
        
        ultima_medicion = Medicion.query.filter_by(estacion_id=estacion_id)\
            .order_by(Medicion.fecha_hora.desc()).first()
        
        resultado = {
            'id': estacion.id,
            'nombre': estacion.nombre,
            'ubicacion': estacion.ubicacion,
            'latitud': estacion.latitud,
            'longitud': estacion.longitud,
            'activa': estacion.activa,
            'ultima_conexion': estacion.ultima_conexion.isoformat() if estacion.ultima_conexion else None,
        }
        
        if ultima_medicion:
            resultado.update({
                'temperatura_actual': ultima_medicion.temperatura,
                'humedad_actual': ultima_medicion.humedad,
                'presion_actual': ultima_medicion.presion,
                'velocidad_viento_actual': ultima_medicion.velocidad_viento,
                'ultima_actualizacion': ultima_medicion.fecha_hora.isoformat(),
            })
        
        return jsonify(resultado), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ======= INICIAR SERVIDOR =======

if __name__ == '__main__':
    # Para desarrollo
    app.run(host='0.0.0.0', port=5000, debug=True)
    
    # Para producción usar:
    # waitress-serve --host=0.0.0.0 --port=5000 app:app
