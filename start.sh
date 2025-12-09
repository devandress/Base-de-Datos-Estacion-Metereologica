#!/bin/bash

# Script para iniciar el Sistema Meteorológico Tijuana
# Uso: bash start.sh

echo "╔════════════════════════════════════════════════════════╗"
echo "║   Sistema Meteorológico Tijuana - Dashboard Avanzado   ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Obtener el directorio del script
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Verificar si existe el entorno virtual
if [ ! -d "met" ]; then
    echo "❌ Error: Entorno virtual no encontrado"
    echo "Por favor, crea el entorno virtual con:"
    echo "  python3 -m venv met"
    exit 1
fi

# Activar el entorno virtual
echo "🔌 Activando entorno virtual..."
source met/bin/activate

# Verificar dependencias
echo "📦 Verificando dependencias..."
python3 -m pip install --quiet flask flask-cors flask-sqlalchemy 2>/dev/null

# Crear la base de datos si no existe
if [ ! -f "meteorologia.db" ]; then
    echo "🗄️  Creando base de datos..."
    python3 -c "from database import db, app; app.app_context().push(); db.create_all()" 2>/dev/null
fi

echo ""
echo "✅ Iniciando servidor..."
echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║  🌐 Dashboard disponible en: http://localhost:5000     ║"
echo "║  📊 Ir a: http://localhost:5000/dashboard             ║"
echo "║  🛑 Presiona CTRL+C para detener el servidor          ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Ejecutar la aplicación
python3 app.py
