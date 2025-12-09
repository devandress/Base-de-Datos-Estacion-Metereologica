#!/bin/bash
# INICIO RÁPIDO - Dashboard Meteorológico

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║         🚀 INICIO RÁPIDO - DASHBOARD METEOROLÓGICO            ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Cambiar a directorio del proyecto
cd /home/andy/Escritorio/meteorologico_tj

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}📍 Directorio actual:${NC}"
pwd
echo ""

echo -e "${BLUE}1️⃣  Verificando estructura...${NC}"
bash verificar.sh 2>/dev/null | tail -20
echo ""

echo -e "${BLUE}2️⃣  Activando entorno virtual...${NC}"
if [ -d "met/bin" ]; then
    source met/bin/activate
    echo -e "${GREEN}✅ Entorno activado: $VIRTUAL_ENV${NC}"
else
    echo -e "${YELLOW}⚠️  No se encontró el entorno virtual${NC}"
    echo "   Crea uno con: python3 -m venv met"
    exit 1
fi
echo ""

echo -e "${BLUE}3️⃣  Verificando dependencias Python...${NC}"
python3 -m pip list | grep -i "Flask\|SQLAlchemy\|cors" || echo "   Instalando dependencias..."
echo ""

echo -e "${BLUE}4️⃣  Estado de la base de datos...${NC}"
if [ -f "meteorologia.db" ]; then
    size=$(du -h meteorologia.db | cut -f1)
    echo -e "${GREEN}✅ Base de datos existente (${size})${NC}"
else
    echo -e "${YELLOW}⚠️  Base de datos no existe (se creará al iniciar)${NC}"
fi
echo ""

echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

echo -e "${GREEN}✨ Todo listo para ejecutar el servidor${NC}"
echo ""
echo -e "${BLUE}5️⃣  Para iniciar:${NC}"
echo ""
echo -e "   ${GREEN}python app.py${NC}"
echo ""
echo -e "${BLUE}6️⃣  Luego abre en el navegador:${NC}"
echo ""
echo -e "   ${GREEN}http://localhost:5000/dashboard${NC}"
echo ""

echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

echo -e "${BLUE}📚 DOCUMENTACIÓN:${NC}"
echo "   • README.md        → Guía principal"
echo "   • DASHBOARD_GUIA.md → Cómo usar"
echo "   • TEST_DATOS.md    → Pruebas"
echo "   • ARQUITECTURA.md  → Diagrama técnico"
echo ""

echo -e "${BLUE}🧪 PARA PROBAR CON DATOS:${NC}"
echo "   Ver TEST_DATOS.md para scripts de prueba"
echo ""

read -p "¿Deseas iniciar el servidor ahora? (s/n): " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Ss]$ ]]; then
    echo ""
    echo -e "${GREEN}🚀 Iniciando Flask...${NC}"
    echo ""
    python app.py
else
    echo ""
    echo -e "${YELLOW}Cuando quieras, ejecuta: python app.py${NC}"
    echo ""
fi
