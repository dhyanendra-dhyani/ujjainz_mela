// Enhanced map initialization with water quality and dustbin features
let map;
let currentLayer = 'all';
let markers = {
    medical: [],
    toilet: [],
    dustbin: [],
    water: [],
    emergency: []
};
let waterQualityChart;

// Initialize map
function initMap() {
    // Ujjain coordinates
    const ujjainCoords = [23.1765, 75.7885];
    
    map = L.map('map', {
        center: ujjainCoords,
        zoom: 13,
        zoomControl: false,
        attributionControl: false
    });

    // Free OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    /* 
    // ArcGIS Pro Integration (Uncomment when ready)
    // Replace 'YOUR_WEBMAP_ID' with your actual ArcGIS Online web map ID
    // L.esri.webMap({
    //     id: 'YOUR_WEBMAP_ID',
    //     map: map
    // });
    */

    // Add custom zoom control
    L.control.zoom({
        position: 'bottomright'
    }).addTo(map);

    // Load enhanced dummy data
    loadEnhancedDummyData();
    
    // Update real-time data
    updateRealTimeData();
    setInterval(updateRealTimeData, 30000); // Update every 30 seconds
}

// Enhanced dummy data with more facilities
function loadEnhancedDummyData() {
    // Medical facilities
    const medicalFacilities = [
        {lat: 23.1765, lng: 75.7885, name: "Primary Health Center - Ram Ghat", status: "available", capacity: "25/30"},
        {lat: 23.1890, lng: 75.7756, name: "Emergency Medical Camp - Mahakal", status: "busy", capacity: "28/30"},
        {lat: 23.1650, lng: 75.7920, name: "Mobile Medical Unit - Shipra Ghat", status: "available", capacity: "8/10"},
        {lat: 23.1820, lng: 75.7680, name: "District Hospital", status: "full", capacity: "50/50"},
        {lat: 23.1720, lng: 75.7800, name: "Ayurvedic Treatment Center", status: "available", capacity: "15/20"},
        {lat: 23.1950, lng: 75.7650, name: "Mobile Medical Unit - Triveni", status: "available", capacity: "6/8"},
        {lat: 23.1600, lng: 75.7950, name: "First Aid Post - Mangalnath", status: "available", capacity: "5/5"}
    ];

    // Enhanced toilet facilities with more locations
    const toiletFacilities = [
        {lat: 23.1780, lng: 75.7900, name: "Toilet Block A - Ram Ghat", status: "available", cleanliness: "Clean", usage: "12/15"},
        {lat: 23.1850, lng: 75.7780, name: "Toilet Block B - Mahakal Area", status: "busy", cleanliness: "Needs Cleaning", usage: "28/30"},
        {lat: 23.1680, lng: 75.7950, name: "Toilet Block C - Shipra Bank", status: "available", cleanliness: "Clean", usage: "5/20"},
        {lat: 23.1750, lng: 75.7820, name: "Toilet Block D - Main Road", status: "full", cleanliness: "Urgent Cleaning", usage: "25/25"},
        {lat: 23.1900, lng: 75.7700, name: "Toilet Block E - Parking Area", status: "available", cleanliness: "Clean", usage: "8/15"},
        {lat: 23.1770, lng: 75.7870, name: "Toilet Block F - Near Temple", status: "available", cleanliness: "Clean", usage: "10/18"},
        {lat: 23.1830, lng: 75.7750, name: "Toilet Block G - Market Area", status: "busy", cleanliness: "Needs Cleaning", usage: "20/22"},
        {lat: 23.1710, lng: 75.7890, name: "Toilet Block H - River Side", status: "available", cleanliness: "Clean", usage: "7/16"},
        {lat: 23.1620, lng: 75.7930, name: "Toilet Block I - South Gate", status: "available", cleanliness: "Clean", usage: "3/12"},
        {lat: 23.1880, lng: 75.7720, name: "Toilet Block J - North Plaza", status: "busy", cleanliness: "Fair", usage: "15/18"}
    ];

    // Dustbin locations with status
    const dustbinFacilities = [
        {lat: 23.1770, lng: 75.7850, name: "Dustbin Station 1 - Ram Ghat Entry", status: "available", capacity: "30%", type: "General Waste"},
        {lat: 23.1790, lng: 75.7875, name: "Dustbin Station 2 - Main Pathway", status: "busy", capacity: "75%", type: "Recyclable"},
        {lat: 23.1800, lng: 75.7900, name: "Dustbin Station 3 - Food Court", status: "full", capacity: "95%", type: "Organic Waste"},
        {lat: 23.1825, lng: 75.7925, name: "Dustbin Station 4 - Temple Area", status: "available", capacity: "40%", type: "Religious Items"},
        {lat: 23.1850, lng: 75.7955, name: "Dustbin Station 5 - Exit Point", status: "available", capacity: "25%", type: "General Waste"},
        {lat: 23.1745, lng: 75.7835, name: "Dustbin Station 6 - Ghat Side", status: "busy", capacity: "80%", type: "Mixed Waste"},
        {lat: 23.1815, lng: 75.7890, name: "Dustbin Station 7 - Central Plaza", status: "available", capacity: "55%", type: "Recyclable"},
        {lat: 23.1670, lng: 75.7920, name: "Dustbin Station 8 - South Area", status: "available", capacity: "35%", type: "General Waste"},
        {lat: 23.1890, lng: 75.7730, name: "Dustbin Station 9 - Market Zone", status: "busy", capacity: "85%", type: "Organic Waste"},
        {lat: 23.1720, lng: 75.7810, name: "Dustbin Station 10 - Medical Area", status: "available", capacity: "20%", type: "Medical Waste"}
    ];

    // Ganga river water quality monitoring stations
    const waterQualityStations = [
        {
            lat: 23.1740, 
            lng: 75.7800, 
            name: "Ganga Water Quality Station 1 - Upper Ghat", 
            status: "excellent",
            data: {
                pH: 7.2,
                dissolvedOxygen: 8.5,
                turbidity: 2.5,
                conductivity: 350,
                temperature: 26,
                coliform: 120,
                bod: 2.8,
                cod: 15
            },
            hourlyData: generateHourlyData()
        },
        {
            lat: 23.1765, 
            lng: 75.7830, 
            name: "Ganga Water Quality Station 2 - Central Ghat", 
            status: "good",
            data: {
                pH: 7.0,
                dissolvedOxygen: 8.0,
                turbidity: 3.0,
                conductivity: 360,
                temperature: 25,
                coliform: 180,
                bod: 3.2,
                cod: 18
            },
            hourlyData: generateHourlyData()
        },
        {
            lat: 23.1792, 
            lng: 75.7855, 
            name: "Ganga Water Quality Station 3 - Lower Ghat", 
            status: "good",
            data: {
                pH: 7.1,
                dissolvedOxygen: 8.3,
                turbidity: 2.8,
                conductivity: 355,
                temperature: 26.2,
                coliform: 150,
                bod: 3.0,
                cod: 16
            },
            hourlyData: generateHourlyData()
        },
        {
            lat: 23.1820, 
            lng: 75.7870, 
            name: "Ganga Water Quality Station 4 - Temple Side", 
            status: "fair",
            data: {
                pH: 6.8,
                dissolvedOxygen: 7.5,
                turbidity: 4.2,
                conductivity: 380,
                temperature: 27,
                coliform: 250,
                bod: 4.1,
                cod: 22
            },
            hourlyData: generateHourlyData()
        }
    ];

    // Emergency services
    const emergencyServices = [
        {lat: 23.1800, lng: 75.7850, name: "Ambulance Station 1", status: "available", vehicles: "3/4"},
        {lat: 23.1700, lng: 75.7750, name: "Fire Station", status: "available", vehicles: "2/2"},
        {lat: 23.1950, lng: 75.7800, name: "Police Control Room", status: "available", officers: "12/15"}
    ];

    // Add markers to map
    addMarkers('medical', medicalFacilities);
    addMarkers('toilet', toiletFacilities);
    addMarkers('dustbin', dustbinFacilities);
    addMarkers('water', waterQualityStations);
    addMarkers('emergency', emergencyServices);

    // Add medical camp paths
    addMedicalPaths();
}

// Generate hourly water quality data for charts
function generateHourlyData() {
    const hours = [];
    const phData = [];
    const doData = [];
    const turbidityData = [];
    
    for (let i = 0; i < 24; i++) {
        hours.push(i + ':00');
        phData.push((Math.random() * 1.5 + 6.5).toFixed(1)); // pH range 6.5-8.0
        doData.push((Math.random() * 3 + 7).toFixed(1)); // DO range 7-10 mg/L
        turbidityData.push((Math.random() * 3 + 1).toFixed(1)); // Turbidity 1-4 NTU
    }
    
    return { hours, phData, doData, turbidityData };
}

// Enhanced marker creation with new icons
function addMarkers(type, facilities) {
    facilities.forEach(facility => {
        const icon = getMarkerIcon(type, facility.status);
        const marker = L.marker([facility.lat, facility.lng], {icon: icon})
            .bindPopup(createPopupContent(type, facility))
            .addTo(map);
        
        // Add click event for water quality stations
        if (type === 'water') {
            marker.on('click', () => {
                showWaterQualityModal(facility);
            });
        }
        
        markers[type].push(marker);
    });
}

// Enhanced marker icons with new types
function getMarkerIcon(type, status) {
    const colors = {
        available: '#10B981',
        busy: '#F59E0B',
        full: '#EF4444',
        excellent: '#3B82F6',
        good: '#06B6D4',
        fair: '#84CC16'
    };
    
    const icons = {
        medical: '🏥',
        toilet: '🚻',
        dustbin: '🗑️',
        water: '💧',
        emergency: '🚨'
    };
    
    return L.divIcon({
        html: `<div style="
            background: ${colors[status]};
            color: white;
            border-radius: 50%;
            width: 35px;
            height: 35px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            border: 3px solid white;
            box-shadow: 0 4px 8px rgba(0,0,0,0.3);
            font-weight: bold;
        ">${icons[type]}</div>`,
        iconSize: [35, 35],
        className: 'custom-marker'
    });
}

// Enhanced popup content with new facility types
function createPopupContent(type, facility) {
    let content = `<div class="popup-header">${facility.name}</div>`;
    
    if (type === 'medical') {
        content += `
            <div><strong>Capacity:</strong> ${facility.capacity}</div>
            <div><strong>Status:</strong> <span class="popup-status status-${facility.status}">${facility.status.toUpperCase()}</span></div>
            <button onclick="getDirections(${facility.lat}, ${facility.lng})" class="popup-button">
                Get Directions
            </button>
        `;
    } else if (type === 'toilet') {
        content += `
            <div><strong>Usage:</strong> ${facility.usage}</div>
            <div><strong>Cleanliness:</strong> ${facility.cleanliness}</div>
            <div><strong>Status:</strong> <span class="popup-status status-${facility.status}">${facility.status.toUpperCase()}</span></div>
            <button onclick="getDirections(${facility.lat}, ${facility.lng})" class="popup-button">
                Get Directions
            </button>
        `;
    } else if (type === 'dustbin') {
        content += `
            <div><strong>Type:</strong> ${facility.type}</div>
            <div><strong>Capacity:</strong> ${facility.capacity}</div>
            <div><strong>Status:</strong> <span class="popup-status status-${facility.status}">${facility.status.toUpperCase()}</span></div>
            <button onclick="reportDustbinIssue('${facility.name}')" class="popup-button">
                Report Issue
            </button>
        `;
    } else if (type === 'water') {
        content += `
            <div><strong>pH:</strong> ${facility.data.pH}</div>
            <div><strong>Dissolved Oxygen:</strong> ${facility.data.dissolvedOxygen} mg/L</div>
            <div><strong>Temperature:</strong> ${facility.data.temperature}°C</div>
            <div><strong>Quality:</strong> <span class="popup-status status-${facility.status}">${facility.status.toUpperCase()}</span></div>
            <button onclick="showWaterQualityModal('${facility.name}')" class="popup-button">
                View Details
            </button>
        `;
    } else if (type === 'emergency') {
        content += `
            <div><strong>Available:</strong> ${facility.vehicles || facility.officers}</div>
            <div><strong>Status:</strong> <span class="popup-status status-${facility.status}">${facility.status.toUpperCase()}</span></div>
            <button onclick="callEmergency('${facility.name}')" class="popup-button">
                Call Now
            </button>
        `;
    }
    
    return content;
}

// Show water quality modal with chart
function showWaterQualityModal(facility) {
    const modal = document.getElementById('waterQualityModal');
    const stationName = document.getElementById('stationName');
    const stationLocation = document.getElementById('stationLocation');
    const lastUpdated = document.getElementById('lastUpdated');
    
    // Update modal content
    stationName.textContent = facility.name;
    stationLocation.textContent = `Lat: ${facility.lat.toFixed(4)}, Lng: ${facility.lng.toFixed(4)}`;
    lastUpdated.textContent = new Date().toLocaleString();
    
    // Update parameter values
    document.getElementById('phValue').textContent = facility.data.pH;
    document.getElementById('doValue').textContent = facility.data.dissolvedOxygen + ' mg/L';
    document.getElementById('turbidityValue').textContent = facility.data.turbidity + ' NTU';
    document.getElementById('conductivityValue').textContent = facility.data.conductivity + ' μS/cm';
    document.getElementById('temperatureValue').textContent = facility.data.temperature + '°C';
    document.getElementById('overallQuality').textContent = facility.status.charAt(0).toUpperCase() + facility.status.slice(1);
    
    // Show modal
    modal.style.display = 'block';
    
    // Create or update chart
    setTimeout(() => {
        createWaterQualityChart(facility.hourlyData);
    }, 100);
}

// Create water quality chart
function createWaterQualityChart(hourlyData) {
    const ctx = document.getElementById('waterQualityChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (waterQualityChart) {
        waterQualityChart.destroy();
    }
    
    waterQualityChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: hourlyData.hours,
            datasets: [
                {
                    label: 'pH Level',
                    data: hourlyData.phData,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Dissolved Oxygen (mg/L)',
                    data: hourlyData.doData,
                    borderColor: '#06B6D4',
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Turbidity (NTU)',
                    data: hourlyData.turbidityData,
                    borderColor: '#84CC16',
                    backgroundColor: 'rgba(132, 204, 22, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '24-Hour Water Quality Trends',
                    font: {
                        size: 16,
                        weight: 'bold'
                    },
                    color: '#1E293B'
                },
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        color: '#64748B'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        color: '#64748B'
                    }
                }
            },
            elements: {
                point: {
                    radius: 4,
                    hoverRadius: 6
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// Enhanced filter functionality for new facility types
function filterMarkers(type) {
    // Hide all markers
    Object.keys(markers).forEach(key => {
        markers[key].forEach(marker => {
            map.removeLayer(marker);
        });
    });

    // Show selected type or all
    if (type === 'all') {
        Object.keys(markers).forEach(key => {
            markers[key].forEach(marker => {
                map.addLayer(marker);
            });
        });
    } else {
        markers[type].forEach(marker => {
            map.addLayer(marker);
        });
    }

    currentLayer = type;
    updateActionButtons();
}

// Enhanced real-time data updates
function updateRealTimeData() {
    // Simulate real-time updates
    const pilgrimCount = (Math.random() * 500000 + 2000000).toFixed(1) + 'M';
    const healthStatuses = ['Normal', 'Alert', 'Emergency'];
    const healthStatus = healthStatuses[Math.floor(Math.random() * healthStatuses.length)];
    const waterQualities = ['Excellent', 'Good', 'Fair'];
    const waterQuality = waterQualities[Math.floor(Math.random() * waterQualities.length)];
    
    document.getElementById('pilgrimCount').textContent = pilgrimCount;
    document.getElementById('healthStatus').textContent = healthStatus;
    document.getElementById('waterQuality').textContent = waterQuality;
    
    // Update facility counts
    document.getElementById('medicalCount').textContent = `${Math.floor(Math.random() * 25) + 20}/30`;
    document.getElementById('toiletCount').textContent = `${Math.floor(Math.random() * 200) + 180}/220`;
    document.getElementById('waterQualityStatus').textContent = waterQuality;
    document.getElementById('dustbinCount').textContent = `${Math.floor(Math.random() * 50) + 40}/55`;
    document.getElementById('alertCount').textContent = Math.floor(Math.random() * 5).toString();
    document.getElementById('airQuality').textContent = ['Good', 'Moderate', 'Poor'][Math.floor(Math.random() * 3)];
}

// Additional functionality for dustbin reporting
function reportDustbinIssue(dustbinName) {
    alert(`Reporting issue for ${dustbinName}...\nIn a real app, this would open a detailed report form.`);
}

// Rest of the JavaScript functions remain the same as in the previous version
// (addMedicalPaths, updateActionButtons, searchLocation, getDirections, callEmergency, etc.)

// Add medical camp paths
function addMedicalPaths() {
    const paths = [
        // Main medical route
        [
            [23.1765, 75.7885], // Ram Ghat Health Center
            [23.1780, 75.7870],
            [23.1820, 75.7850],
            [23.1890, 75.7756]  // Mahakal Medical Camp
        ],
        // Emergency evacuation route
        [
            [23.1650, 75.7920], // Shipra Ghat
            [23.1680, 75.7900],
            [23.1720, 75.7880],
            [23.1820, 75.7680]  // District Hospital
        ]
    ];

    paths.forEach((path, index) => {
        L.polyline(path, {
            color: index === 0 ? '#10B981' : '#EF4444',
            weight: 4,
            opacity: 0.8,
            dashArray: '10, 10'
        }).addTo(map);
    });
}

// Update action button states
function updateActionButtons() {
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`[data-type="${currentLayer}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// Search functionality
function searchLocation(query) {
    if (!query.trim()) return;
    
    // Enhanced search results
    const searchResults = [
        {name: "Ram Ghat", lat: 23.1765, lng: 75.7885},
        {name: "Mahakal Temple", lat: 23.1890, lng: 75.7756},
        {name: "Shipra Ghat", lat: 23.1650, lng: 75.7920},
        {name: "Kshipra River", lat: 23.1750, lng: 75.7850},
        {name: "Water Quality Station 1", lat: 23.1740, lng: 75.7800},
        {name: "Toilet Block A", lat: 23.1780, lng: 75.7900},
        {name: "Dustbin Station 1", lat: 23.1770, lng: 75.7850}
    ];
    
    const result = searchResults.find(place => 
        place.name.toLowerCase().includes(query.toLowerCase())
    );
    
    if (result) {
        map.setView([result.lat, result.lng], 16);
        L.popup()
            .setLatLng([result.lat, result.lng])
            .setContent(`<strong>${result.name}</strong><br>Search Result`)
            .openOn(map);
    } else {
        alert('Location not found. Try searching for Ram Ghat, Mahakal Temple, or facility types.');
    }
}

// Get directions (mock function)
function getDirections(lat, lng) {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            
            // Simple route line
            L.polyline([
                [userLat, userLng],
                [lat, lng]
            ], {
                color: '#FF7A00',
                weight: 5,
                opacity: 0.8
            }).addTo(map);
            
            alert('Route displayed on map. In a real app, this would show turn-by-turn directions.');
        });
    } else {
        alert('Geolocation not supported');
    }
}

// Emergency call function
function callEmergency(facilityName) {
    alert(`Calling ${facilityName}...\nIn a real app, this would initiate an emergency call.`);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    initMap();
    
    // Action buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            
            if (type === 'report') {
                document.getElementById('reportModal').style.display = 'block';
            } else {
                filterMarkers(type);
            }
        });
    });
    
    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', function() {
        const query = document.getElementById('searchInput').value;
        searchLocation(query);
    });
    
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value;
            searchLocation(query);
        }
    });
    
    // Map controls
    document.getElementById('locateBtn').addEventListener('click', function() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                map.setView([lat, lng], 16);
                
                L.marker([lat, lng])
                    .bindPopup('Your Location')
                    .addTo(map);
            });
        }
    });
    
    document.getElementById('fullscreenBtn').addEventListener('click', function() {
        const mapContainer = document.querySelector('.map-container');
        if (mapContainer.requestFullscreen) {
            mapContainer.requestFullscreen();
        }
    });
    
    // Panel toggle
    document.getElementById('togglePanel').addEventListener('click', function() {
        const panel = document.querySelector('.panel-content');
        const icon = this.querySelector('i');
        
        if (panel.style.display === 'none') {
            panel.style.display = 'block';
            icon.className = 'fas fa-chevron-up';
        } else {
            panel.style.display = 'none';
            icon.className = 'fas fa-chevron-down';
        }
    });
    
    // Modal functionality
    document.getElementById('closeModal').addEventListener('click', function() {
        document.getElementById('reportModal').style.display = 'none';
    });
    
    document.getElementById('closeWaterModal').addEventListener('click', function() {
        document.getElementById('waterQualityModal').style.display = 'none';
    });
    
    document.getElementById('reportForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const issueType = document.getElementById('issueType').value;
        const description = document.getElementById('issueDescription').value;
        
        alert(`Report submitted!\nType: ${issueType}\nDescription: ${description}`);
        
        document.getElementById('reportModal').style.display = 'none';
        this.reset();
    });
    
    // Click outside modal to close
    window.addEventListener('click', function(e) {
        const reportModal = document.getElementById('reportModal');
        const waterModal = document.getElementById('waterQualityModal');
        
        if (e.target === reportModal) {
            reportModal.style.display = 'none';
        }
        if (e.target === waterModal) {
            waterModal.style.display = 'none';
        }
    });
});

// Responsive map resize
window.addEventListener('resize', function() {
    if (map) {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
    }
});
