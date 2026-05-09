const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3002;

const CLICK_LOG_FILE = path.join(__dirname, 'click_stats.json');

let clickStats = {};
if (fs.existsSync(CLICK_LOG_FILE)) {
    try {
        const data = fs.readFileSync(CLICK_LOG_FILE, 'utf8');
        clickStats = JSON.parse(data);
    } catch (e) {
        clickStats = {};
    }
}

function saveClickStats() {
    fs.writeFileSync(CLICK_LOG_FILE, JSON.stringify(clickStats, null, 2), 'utf8');
}

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/click', (req, res) => {
    const { planetName } = req.body;
    if (!planetName) {
        return res.status(400).json({ error: '缺少planetName参数' });
    }

    const timestamp = new Date().toISOString();
    
    if (!clickStats[planetName]) {
        clickStats[planetName] = {
            count: 0,
            clicks: []
        };
    }

    clickStats[planetName].count += 1;
    clickStats[planetName].clicks.push({ timestamp });

    saveClickStats();

    res.json({ 
        success: true, 
        planetName, 
        totalClicks: clickStats[planetName].count 
    });
});

app.get('/api/stats', (req, res) => {
    const summary = {};
    for (const planet in clickStats) {
        summary[planet] = clickStats[planet].count;
    }
    res.json(summary);
});

app.listen(PORT, () => {
    console.log(`太阳系可视化应用运行在: http://localhost:${PORT}`);
});
