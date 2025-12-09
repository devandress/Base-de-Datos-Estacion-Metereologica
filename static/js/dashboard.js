// Variables globales
let map;
let markers = {};
let charts = {};
let estacionesData = [];
let medicionesData = [];
let estacionSeleccionada = null;

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    inicializarMapa();
    cargarEstaciones();
    establecerFechasDefault();
    actualizarTiempoActual();
    setInterval(actualizarTiempoActual, 1000);
    setInterval(recargarDatos, 60000); // Actualizar cada minuto
});

// ============== MAPA ==============
function inicializarMapa() {
    // Centro: Tijuana, BC
    map = L.map('map').setView([32.5149, -117.0382], 12);
    
    // Capa base
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        maxNativeZoom: 18
    }).addTo(map);
    
    // Capa adicional para modo oscuro (opcional)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '© CartoDB',
        maxZoom: 19,
        maxNativeZoom: 18,
        name: 'CartoDB Light'
    });
}

function actualizarMarcadores(estaciones) {
    // Limpiar marcadores antiguos
    Object.values(markers).forEach(marker => map.removeLayer(marker));
    markers = {};
    
    estaciones.forEach(estacion => {
        if (estacion.latitud && estacion.longitud) {
            const color = obtenerColorTemperatura(estacion.temperatura_actual || 0);
            const icon = L.divIcon({
                className: 'custom-marker',
                html: `<div style="background: ${color}; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);">${estacion.temperatura_actual?.toFixed(1) || '?'}°</div>`,
                iconSize: [40, 40],
                iconAnchor: [20, 20]
            });
            
            const marker = L.marker([estacion.latitud, estacion.longitud], { icon: icon })
                .bindPopup(`
                    <div style="font-size: 0.9rem;">
                        <strong>${estacion.nombre}</strong><br>
                        <small>${estacion.ubicacion || 'Tijuana, BC'}</small><br>
                        <hr style="margin: 0.5rem 0;">
                        <div>🌡️ Temp: <strong>${estacion.temperatura_actual?.toFixed(1) || '--'}°C</strong></div>
                        <div>💧 Humedad: <strong>${estacion.humedad_actual?.toFixed(1) || '--'}%</strong></div>
                        <div>📊 Presión: <strong>${estacion.presion_actual?.toFixed(1) || '--'} mb</strong></div>
                        <div>💨 Viento: <strong>${estacion.velocidad_viento_actual?.toFixed(1) || '--'} km/h</strong></div>
                        <div style="margin-top: 0.5rem; font-size: 0.8rem; color: #666;">
                            Última: ${formatearFecha(estacion.ultima_actualizacion)}
                        </div>
                        <button onclick="seleccionarEstacion(${estacion.id})" class="btn btn-sm btn-primary mt-2 w-100">
                            Ver Detalles
                        </button>
                    </div>
                `)
                .on('click', function() {
                    seleccionarEstacion(estacion.id);
                });
            
            markers[estacion.id] = marker;
            marker.addTo(map);
        }
    });
}

function obtenerColorTemperatura(temp) {
    if (temp < 5) return '#4169e1';      // Azul oscuro
    if (temp < 15) return '#87ceeb';     // Celeste
    if (temp < 25) return '#ffd700';     // Oro
    if (temp < 35) return '#ffa500';     // Naranja
    return '#ff6b6b';                    // Rojo
}

// ============== ESTACIONES ==============
function cargarEstaciones() {
    fetch('/api/estaciones')
        .then(response => response.json())
        .then(estaciones => {
            estacionesData = estaciones;
            actualizarMarcadores(estaciones);
            actualizarListaSidebar(estaciones);
            actualizarFiltroEstaciones(estaciones);
            cargarDatos();
        })
        .catch(error => console.error('Error cargando estaciones:', error));
}

function actualizarListaSidebar(estaciones) {
    const lista = document.getElementById('station-list');
    lista.innerHTML = '';
    
    estaciones.forEach(estacion => {
        const div = document.createElement('div');
        div.className = `station-item ${estacionSeleccionada === estacion.id ? 'active' : ''}`;
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <span class="status-badge ${estacion.activa ? 'status-online' : 'status-offline'}"></span>
                    <strong>${estacion.nombre}</strong>
                    <div style="font-size: 0.85rem; color: #666;">
                        🌡️ ${estacion.temperatura_actual?.toFixed(1) || '--'}°C
                        💧 ${estacion.humedad_actual?.toFixed(1) || '--'}%
                    </div>
                </div>
                <div style="text-align: right; font-size: 0.8rem; color: #999;">
                    ${formatearFecha(estacion.ultima_actualizacion)}
                </div>
            </div>
        `;
        div.onclick = () => seleccionarEstacion(estacion.id);
        lista.appendChild(div);
    });
}

function actualizarFiltroEstaciones(estaciones) {
    const select = document.getElementById('station-filter');
    const options = select.innerHTML;
    
    estaciones.forEach(estacion => {
        const option = document.createElement('option');
        option.value = estacion.id;
        option.textContent = estacion.nombre;
        select.appendChild(option);
    });
}

function seleccionarEstacion(estacionId) {
    estacionSeleccionada = estacionId;
    actualizarListaSidebar(estacionesData);
    
    // Centrar mapa en la estación
    const estacion = estacionesData.find(e => e.id === estacionId);
    if (estacion && estacion.latitud && estacion.longitud) {
        map.setView([estacion.latitud, estacion.longitud], 14);
        markers[estacionId].openPopup();
    }
    
    cargarDatos();
}

// ============== DATOS ==============
function establecerFechasDefault() {
    const hoy = new Date();
    const hace7dias = new Date(hoy.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    document.getElementById('date-from').valueAsDate = hace7dias;
    document.getElementById('date-to').valueAsDate = hoy;
}

function cargarDatos() {
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;
    const estacionId = document.getElementById('station-filter').value || null;
    
    let url = `/api/datos?desde=${dateFrom}&hasta=${dateTo}`;
    if (estacionId) {
        url += `&estacion_id=${estacionId}`;
    }
    
    fetch(url)
        .then(response => response.json())
        .then(datos => {
            medicionesData = datos;
            actualizarMetricas(datos);
            actualizarGraficos(datos);
            actualizarTabla(datos);
        })
        .catch(error => console.error('Error cargando datos:', error));
}

function actualizarMetricas(datos) {
    if (datos.length === 0) {
        document.getElementById('max-temp').textContent = '--°C';
        document.getElementById('min-temp').textContent = '--°C';
        return;
    }
    
    const temperaturas = datos.map(d => d.temperatura).filter(t => t !== null);
    const maxTemp = Math.max(...temperaturas);
    const minTemp = Math.min(...temperaturas);
    
    document.getElementById('max-temp').textContent = maxTemp.toFixed(1) + '°C';
    document.getElementById('min-temp').textContent = minTemp.toFixed(1) + '°C';
}

function actualizarGraficos(datos) {
    if (datos.length === 0) return;
    
    // Agrupar datos por estación
    const datosPorEstacion = {};
    datos.forEach(dato => {
        if (!datosPorEstacion[dato.estacion_nombre]) {
            datosPorEstacion[dato.estacion_nombre] = [];
        }
        datosPorEstacion[dato.estacion_nombre].push(dato);
    });
    
    const labels = datos.map(d => formatearFecha(d.fecha_hora)).slice(0, 50);
    const estaciones = Object.keys(datosPorEstacion);
    
    // Gráfico de Temperatura
    const ctxTemp = document.getElementById('temperatureChart').getContext('2d');
    const datasetTemp = estaciones.map((estacion, idx) => {
        const color = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'][idx % 5];
        return {
            label: estacion,
            data: datosPorEstacion[estacion].map(d => d.temperatura),
            borderColor: color,
            backgroundColor: color + '22',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: true
        };
    });
    
    if (charts.temperature) charts.temperature.destroy();
    charts.temperature = new Chart(ctxTemp, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasetTemp
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    title: { display: true, text: 'Temperatura (°C)' }
                }
            }
        }
    });
    
    // Gráfico de Humedad
    const ctxHumidity = document.getElementById('humidityChart').getContext('2d');
    const datasetHumidity = estaciones.map((estacion, idx) => {
        const color = ['#74b9ff', '#00b894', '#fdcb6e', '#e17055', '#6c5ce7'][idx % 5];
        return {
            label: estacion,
            data: datosPorEstacion[estacion].map(d => d.humedad),
            borderColor: color,
            backgroundColor: color + '22',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: true
        };
    });
    
    if (charts.humidity) charts.humidity.destroy();
    charts.humidity = new Chart(ctxHumidity, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasetHumidity
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    min: 0,
                    max: 100,
                    title: { display: true, text: 'Humedad (%)' }
                }
            }
        }
    });
    
    // Gráfico de Presión
    const ctxPressure = document.getElementById('pressureChart').getContext('2d');
    const datasetPressure = estaciones.map((estacion, idx) => {
        const color = ['#fd79a8', '#fdcb6e', '#55efc4', '#74b9ff', '#a29bfe'][idx % 5];
        return {
            label: estacion,
            data: datosPorEstacion[estacion].map(d => d.presion),
            borderColor: color,
            backgroundColor: color + '22',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: true
        };
    });
    
    if (charts.pressure) charts.pressure.destroy();
    charts.pressure = new Chart(ctxPressure, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasetPressure
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    title: { display: true, text: 'Presión (mb)' }
                }
            }
        }
    });
    
    // Gráfico de Viento
    const ctxWind = document.getElementById('windChart').getContext('2d');
    const datasetWind = estaciones.map((estacion, idx) => {
        const color = ['#fab1a0', '#74b9ff', '#00b894', '#fdcb6e', '#e17055'][idx % 5];
        return {
            label: estacion,
            data: datosPorEstacion[estacion].map(d => d.velocidad_viento || 0),
            borderColor: color,
            backgroundColor: color + '22',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: true
        };
    });
    
    if (charts.wind) charts.wind.destroy();
    charts.wind = new Chart(ctxWind, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasetWind
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    title: { display: true, text: 'Velocidad (km/h)' }
                }
            }
        }
    });
}

function actualizarTabla(datos) {
    const tbody = document.getElementById('data-table');
    tbody.innerHTML = '';
    
    if (datos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No hay datos disponibles</td></tr>';
        return;
    }
    
    datos.slice(0, 50).forEach(dato => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${dato.estacion_nombre || '--'}</strong></td>
            <td>${formatearFecha(dato.fecha_hora)}</td>
            <td>
                <span class="badge" style="background: ${obtenerColorTemperatura(dato.temperatura)};">
                    ${dato.temperatura?.toFixed(1) || '--'}°C
                </span>
            </td>
            <td>${dato.humedad?.toFixed(1) || '--'}%</td>
            <td>${dato.presion?.toFixed(1) || '--'} mb</td>
            <td>${dato.velocidad_viento?.toFixed(1) || '--'} km/h</td>
            <td>${dato.direccion_viento || '--'}</td>
        `;
        tbody.appendChild(tr);
    });
}

// ============== FILTROS ==============
function aplicarFiltros() {
    cargarDatos();
}

function reiniciarFiltros() {
    document.getElementById('station-filter').value = '';
    establecerFechasDefault();
    estacionSeleccionada = null;
    cargarDatos();
}

// ============== UTILIDADES ==============
function formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString('es-ES') + ' ' + fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

function actualizarTiempoActual() {
    const ahora = new Date();
    document.getElementById('current-time').textContent = ahora.toLocaleTimeString('es-ES');
}

function recargarDatos() {
    cargarEstaciones();
}
