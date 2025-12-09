#!/bin/bash
# Script de verificación rápida del Dashboard

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║   VERIFICACIÓN DE INSTALACIÓN - Dashboard Meteorológico        ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Contador
total=0
ok=0

# Función para verificar archivo
check_file() {
    total=$((total + 1))
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅${NC} $1 ($(du -h "$1" | cut -f1))"
        ok=$((ok + 1))
    else
        echo -e "${RED}❌${NC} $1 (NO ENCONTRADO)"
    fi
}

# Función para verificar directorio
check_dir() {
    total=$((total + 1))
    if [ -d "$1" ]; then
        echo -e "${GREEN}✅${NC} $1/"
        ok=$((ok + 1))
    else
        echo -e "${RED}❌${NC} $1/ (NO ENCONTRADO)"
    fi
}

echo "📁 ESTRUCTURA DE CARPETAS"
echo "─────────────────────────────────────────────────────────────────"
check_dir "templates"
check_dir "static"
check_dir "static/css"
check_dir "static/js"
check_dir "routes"
check_dir "services"
check_dir "met"
echo ""

echo "📄 ARCHIVOS PRINCIPALES"
echo "─────────────────────────────────────────────────────────────────"
check_file "app.py"
check_file "database.py"
check_file "models.py"
echo ""

echo "🖥️  TEMPLATES HTML"
echo "─────────────────────────────────────────────────────────────────"
check_file "templates/index.html"
check_file "templates/dashboard.html"
echo ""

echo "🎨 ESTILOS CSS"
echo "─────────────────────────────────────────────────────────────────"
check_file "static/css/style.css"
echo ""

echo "🔧 JAVASCRIPT"
echo "─────────────────────────────────────────────────────────────────"
check_file "static/js/app.js"
check_file "static/js/dashboard.js"
echo ""

echo "📚 DOCUMENTACIÓN"
echo "─────────────────────────────────────────────────────────────────"
check_file "RESUMEN.md"
check_file "DASHBOARD_GUIA.md"
check_file "TEST_DATOS.md"
check_file "ARQUITECTURA.md"
check_file "Backend.md"
echo ""

echo "⚙️  DEPENDENCIAS PYTHON"
echo "─────────────────────────────────────────────────────────────────"

# Verificar si el entorno virtual está activado
if [ -z "$VIRTUAL_ENV" ]; then
    echo -e "${YELLOW}⚠️ ${NC} Entorno virtual NO activado"
    echo "   Ejecuta: source met/bin/activate"
else
    echo -e "${GREEN}✅${NC} Entorno virtual: $VIRTUAL_ENV"
fi
echo ""

# Resumens
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                        RESUMEN                                 ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo -e "Archivos verificados: ${GREEN}$ok${NC}/$total"
echo ""

if [ $ok -eq $total ]; then
    echo -e "${GREEN}✅ TODO PARECE ESTAR CORRECTO${NC}"
    echo ""
    echo "Para iniciar el servidor:"
    echo "  1. source met/bin/activate"
    echo "  2. python app.py"
    echo "  3. Abre en el navegador: http://localhost:5000/dashboard"
    echo ""
else
    echo -e "${RED}❌ ALGUNOS ARCHIVOS ESTÁN FALTANDO${NC}"
    echo "   Por favor, verifica que todos los archivos estén presentes."
    echo ""
fi

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║            DOCUMENTACIÓN DISPONIBLE                            ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "📖 RESUMEN.md"
echo "   → Descripción rápida de todo lo que se creó"
echo ""
echo "📖 DASHBOARD_GUIA.md"
echo "   → Cómo usar la interfaz y endpoints API"
echo ""
echo "📖 TEST_DATOS.md"
echo "   → Scripts para generar datos de prueba"
echo ""
echo "📖 ARQUITECTURA.md"
echo "   → Diagrama técnico detallado del sistema"
echo ""
echo "Para leer un archivo:"
echo "  cat RESUMEN.md"
echo "  less DASHBOARD_GUIA.md"
echo ""
