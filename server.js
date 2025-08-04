const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Enhanced mock database with water quality and dustbin data
let toiletData = [
    {
        id: 'toilet_block_a',
        name: 'Toilet Block A - Ram Ghat',
        location: {lat: 23.1780, lng: 75.7900},
        occupancy: false,
        usage_count: 12,
        last_cleaned: new Date(Date.now() - 2 * 60 * 60 * 1000),
        cleanliness_score: 85,
        status: 'available'
    },
    {
        id: 'toilet_block_b',
        name: 'Toilet Block B - Mahakal Area',
        location: {lat: 23.1850, lng: 75.7780},
        occupancy: true,
        usage_count: 28,
        last_cleaned: new Date(Date.now() - 4 * 60 * 60 * 1000),
        cleanliness_score: 60,
        status: 'busy'
    },
    // Add more toilet data...
];

let dustbinData = [
    {
        id: 'dustbin_station_1',
        name: 'Dustbin Station 1 - Ram Ghat Entry',
        location: {lat: 23.1770, lng: 75.7850},
        capacity_percentage: 30,
        type: 'General Waste',
        last_emptied: new Date(Date.now() - 6 * 60 * 60 * 1000),
        status: 'available'
    },
    {
        id: 'dustbin_station_2',
        name: 'Dustbin Station 2 - Main Pathway',
        location: {lat: 23.1790, lng: 75.7875},
        capacity_percentage: 75,
        type: 'Recyclable',
        last_emptied: new Date(Date.now() - 12 * 60 * 60 * 1000),
        status: 'busy'
    },
    // Add more dustbin data...
];

let waterQualityData = [
    {
        id: 'water_station_1',
        name: 'Ganga Water Quality Station 1 - Upper Ghat',
        location: {lat: 23.1740, lng: 75.7800},
        parameters: {
            pH: 7.2,
            dissolved_oxygen: 8.5,
            turbidity: 2.5,
            conductivity: 350,
            temperature: 26,
            coliform: 120,
            bod: 2.8,
            cod: 15
        },
        status: 'excellent',
        last_updated: new Date()
    },
    {
        id: 'water_station_2',
        name: 'Ganga Water Quality Station 2 - Central Ghat',
        location: {lat: 23.1765, lng: 75.7830},
        parameters: {
            pH: 7.0,
            dissolved_oxygen: 8.0,
            turbidity: 3.0,
            conductivity: 360,
            temperature: 25,
            coliform: 180,
            bod: 3.2,
            cod: 18
        },
        status: 'good',
        last_updated: new Date()
    },
    // Add more water quality stations...
];

let healthData = {
    total_pilgrims: 2500000,
    active_cases: 15,
    medical_facilities: 30,
    available_beds: 120,
    toilet_facilities: 220,
    dustbin_stations: 55,
    water_quality_stations: 4,
    alerts: []
};

// API Routes

// Get all water quality data
app.get('/api/water-quality', (req, res) => {
    res.json({
        success: true,
        data: waterQualityData,
        timestamp: new Date().toISOString()
    });
});

// Get specific water quality station
app.get('/api/water-quality/:id', (req, res) => {
    const station = waterQualityData.find(s => s.id === req.params.id);
    if (station) {
        res.json({
            success: true,
            data: station,
            timestamp: new Date().toISOString()
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Water quality station not found'
        });
    }
});

// Update water quality data (sensor endpoint)
app.post('/api/water-quality/:id/update', (req, res) => {
    const stationId = req.params.id;
    const updateData = req.body;
    
    const stationIndex = waterQualityData.findIndex(s => s.id === stationId);
    
    if (stationIndex !== -1) {
        waterQualityData[stationIndex] = {
            ...waterQualityData[stationIndex],
            parameters: {
                ...waterQualityData[stationIndex].parameters,
                ...updateData.parameters
            },
            last_updated: new Date().toISOString()
        };
        
        // Calculate overall water quality status
        const station = waterQualityData[stationIndex];
        const { pH, dissolved_oxygen, turbidity, coliform } = station.parameters;
        
        let qualityScore = 0;
        
        // pH scoring (optimal range: 6.5-8.5)
        if (pH >= 6.5 && pH <= 8.5) qualityScore += 25;
        else if (pH >= 6.0 && pH <= 9.0) qualityScore += 15;
        else qualityScore += 5;
        
        // Dissolved oxygen scoring (higher is better)
        if (dissolved_oxygen >= 8) qualityScore += 25;
        else if (dissolved_oxygen >= 6) qualityScore += 15;
        else qualityScore += 5;
        
        // Turbidity scoring (lower is better)
        if (turbidity <= 3) qualityScore += 25;
        else if (turbidity <= 5) qualityScore += 15;
        else qualityScore += 5;
        
        // Coliform scoring (lower is better)
        if (coliform <= 150) qualityScore += 25;
        else if (coliform <= 300) qualityScore += 15;
        else qualityScore += 5;
        
        // Determine status based on score
        if (qualityScore >= 80) station.status = 'excellent';
        else if (qualityScore >= 60) station.status = 'good';
        else station.status = 'fair';
        
        res.json({
            success: true,
            message: 'Water quality data updated successfully',
            data: station
        });
        
    } else {
        res.status(404).json({
            success: false,
            message: 'Water quality station not found'
        });
    }
});

// Get all dustbin data
app.get('/api/dustbins', (req, res) => {
    res.json({
        success: true,
        data: dustbinData,
        timestamp: new Date().toISOString()
    });
});

// Update dustbin data (sensor endpoint)
app.post('/api/dustbins/:id/update', (req, res) => {
    const dustbinId = req.params.id;
    const updateData = req.body;
    
    const dustbinIndex = dustbinData.findIndex(d => d.id === dustbinId);
    
    if (dustbinIndex !== -1) {
        dustbinData[dustbinIndex] = {
            ...dustbinData[dustbinIndex],
            ...updateData,
            last_updated: new Date().toISOString()
        };
        
        // Update status based on capacity
        const dustbin = dustbinData[dustbinIndex];
        if (dustbin.capacity_percentage >= 90) {
            dustbin.status = 'full';
        } else if (dustbin.capacity_percentage >= 70) {
            dustbin.status = 'busy';
        } else {
            dustbin.status = 'available';
        }
        
        res.json({
            success: true,
            message: 'Dustbin data updated successfully',
            data: dustbin
        });
        
    } else {
        res.status(404).json({
            success: false,
            message: 'Dustbin not found'
        });
    }
});

// Get comprehensive dashboard data
app.get('/api/dashboard', (req, res) => {
    const dashboardData = {
        ...healthData,
        water_quality_average: calculateAverageWaterQuality(),
        dustbin_utilization: calculateDustbinUtilization(),
        toilet_utilization: calculateToiletUtilization(),
        timestamp: new Date().toISOString()
    };
    
    res.json({
        success: true,
        data: dashboardData
    });
});

// Calculate average water quality
function calculateAverageWaterQuality() {
    const excellentCount = waterQualityData.filter(s => s.status === 'excellent').length;
    const goodCount = waterQualityData.filter(s => s.status === 'good').length;
    const fairCount = waterQualityData.filter(s => s.status === 'fair').length;
    
    const total = waterQualityData.length;
    const score = (excellentCount * 3 + goodCount * 2 + fairCount * 1) / total;
    
    if (score >= 2.5) return 'excellent';
    else if (score >= 1.5) return 'good';
    else return 'fair';
}

// Calculate dustbin utilization
function calculateDustbinUtilization() {
    const totalCapacity = dustbinData.length * 100;
    const currentUsage = dustbinData.reduce((sum, dustbin) => sum + dustbin.capacity_percentage, 0);
    return Math.round((currentUsage / totalCapacity) * 100);
}

// Calculate toilet utilization
function calculateToiletUtilization() {
    const busyToilets = toiletData.filter(t => t.status === 'busy' || t.status === 'full').length;
    return Math.round((busyToilets / toiletData.length) * 100);
}

// Existing toilet endpoints (from previous version)
app.get('/api/toilets', (req, res) => {
    res.json({
        success: true,
        data: toiletData,
        timestamp: new Date().toISOString()
    });
});

app.post('/api/toilets/:id/update', (req, res) => {
    // Implementation from previous version
    const toiletId = req.params.id;
    const updateData = req.body;
    
    const toiletIndex = toiletData.findIndex(t => t.id === toiletId);
    
    if (toiletIndex !== -1) {
        toiletData[toiletIndex] = {
            ...toiletData[toiletIndex],
            ...updateData,
            last_updated: new Date().toISOString()
        };
        
        res.json({
            success: true,
            message: 'Toilet data updated successfully',
            data: toiletData[toiletIndex]
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Toilet not found'
        });
    }
});

// Enhanced health report submission
app.post('/api/health/report', (req, res) => {
    const reportData = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        ...req.body
    };
    
    console.log('Enhanced health report received:', reportData);
    
    if (reportData.issueType === 'medical' || reportData.severity === 'high') {
        healthData.alerts.push({
            id: reportData.id,
            type: reportData.issueType,
            message: reportData.description,
            location: reportData.location,
            timestamp: reportData.timestamp,
            status: 'active'
        });
    }
    
    res.json({
        success: true,
        message: 'Report submitted successfully',
        report_id: reportData.id
    });
});

// Real-time simulation with enhanced data
setInterval(() => {
    // Update water quality data
    waterQualityData.forEach(station => {
        station.parameters.pH += (Math.random() - 0.5) * 0.1;
        station.parameters.dissolved_oxygen += (Math.random() - 0.5) * 0.2;
        station.parameters.turbidity += (Math.random() - 0.5) * 0.1;
        station.parameters.temperature += (Math.random() - 0.5) * 0.5;
        station.last_updated = new Date();
    });
    
    // Update dustbin data
    dustbinData.forEach(dustbin => {
        if (Math.random() > 0.9) {
            dustbin.capacity_percentage = Math.min(100, dustbin.capacity_percentage + Math.floor(Math.random() * 10));
        }
    });
    
    // Update toilet data
    toiletData.forEach(toilet => {
        if (Math.random() > 0.8) {
            toilet.usage_count = Math.min(30, toilet.usage_count + 1);
        }
        if (Math.random() > 0.9) {
            toilet.occupancy = !toilet.occupancy;
        }
    });
    
}, 60000); // Update every minute

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Serve main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Enhanced Simhastha 2028 Health Surveillance Server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to view the application`);
    console.log(`Features: Water Quality Monitoring, Dustbin Management, Enhanced UI`);
});

module.exports = app;
