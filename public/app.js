const planets = [
    { name: '水星', englishName: 'Mercury', radius: 5, orbitRadius: 80, speed: 0.04, color: '#B5B5B5', distanceFromSun: '5790万公里', diameter: '4878公里', orbitalPeriod: '88天', rotationPeriod: '59天', moons: 0, description: '水星是太阳系中最小的行星，也是距离太阳最近的行星。它没有大气层，表面布满陨石坑，昼夜温差极大。' },
    { name: '金星', englishName: 'Venus', radius: 8, orbitRadius: 120, speed: 0.015, color: '#E6C87A', distanceFromSun: '1.08亿公里', diameter: '12103公里', orbitalPeriod: '225天', rotationPeriod: '243天', moons: 0, description: '金星是太阳系中最热的行星，拥有浓厚的二氧化碳大气层，表面温度高达465°C。它的自转方向与大多数行星相反。' },
    { name: '地球', englishName: 'Earth', radius: 9, orbitRadius: 170, speed: 0.01, color: '#6B93D6', distanceFromSun: '1.5亿公里', diameter: '12742公里', orbitalPeriod: '365天', rotationPeriod: '24小时', moons: 1, description: '地球是太阳系中唯一已知存在生命的行星。它拥有液态水和适宜的大气层，为生命的诞生和演化提供了条件。' },
    { name: '火星', englishName: 'Mars', radius: 6, orbitRadius: 220, speed: 0.008, color: '#C1440E', distanceFromSun: '2.28亿公里', diameter: '6787公里', orbitalPeriod: '687天', rotationPeriod: '24.6小时', moons: 2, description: '火星被称为"红色星球"，表面含有大量氧化铁。它拥有太阳系最高的火山（奥林匹斯山）和最深的峡谷（水手谷）。' },
    { name: '木星', englishName: 'Jupiter', radius: 20, orbitRadius: 310, speed: 0.004, color: '#D8CA9D', distanceFromSun: '7.78亿公里', diameter: '139820公里', orbitalPeriod: '12年', rotationPeriod: '9.9小时', moons: 95, description: '木星是太阳系中最大的行星，质量是其他所有行星总和的2.5倍。它著名的大红斑是一个持续了数百年的巨大风暴。' },
    { name: '土星', englishName: 'Saturn', radius: 17, orbitRadius: 400, speed: 0.003, color: '#F4D59E', hasRings: true, distanceFromSun: '14.3亿公里', diameter: '116460公里', orbitalPeriod: '29.5年', rotationPeriod: '10.7小时', moons: 146, description: '土星以其壮观的环系而闻名，主要由冰块和岩石碎片组成。它的密度非常低，如果有足够大的海洋，土星可以漂浮在水面上。' },
    { name: '天王星', englishName: 'Uranus', radius: 12, orbitRadius: 480, speed: 0.002, color: '#D1E7E7', distanceFromSun: '28.7亿公里', diameter: '50724公里', orbitalPeriod: '84年', rotationPeriod: '17.2小时', moons: 27, description: '天王星是一颗冰巨星，自转轴几乎与公转轨道平行，因此它是"躺着"旋转的。它呈现出淡蓝色，是因为大气中含有甲烷。' },
    { name: '海王星', englishName: 'Neptune', radius: 12, orbitRadius: 550, speed: 0.001, color: '#5B5DDF', distanceFromSun: '45亿公里', diameter: '49244公里', orbitalPeriod: '165年', rotationPeriod: '16.1小时', moons: 14, description: '海王星是太阳系最远的行星，拥有太阳系中最强烈的风暴，风速可达每小时2100公里。它也是通过数学计算预测后被发现的。' }
];

const sun = { name: '太阳', englishName: 'Sun', radius: 30, color: '#FDB813', distanceFromSun: '0', diameter: '139.2万公里', description: '太阳是太阳系的中心恒星，主要由氢和氦组成。它通过核聚变反应产生光和热，为地球提供生命所需的能量。太阳占太阳系总质量的99.86%。' };

const satellites = [
    { name: '旅行者1号', englishName: 'Voyager 1', color: '#FF6B6B', radius: 4, orbitRadius: 620, speed: 0.0008, phase: 0, launchDate: '1977年9月5日', currentDistance: '约240亿公里', description: '旅行者1号是距离地球最远的人造物体，于1977年发射。它已经穿越了太阳系的边缘，进入星际空间。它携带了金唱片，记录了地球的声音和图像。' },
    { name: '旅行者2号', englishName: 'Voyager 2', color: '#4ECDC4', radius: 4, orbitRadius: 580, speed: 0.0007, phase: 0.5, launchDate: '1977年8月20日', currentDistance: '约200亿公里', description: '旅行者2号在1977年比旅行者1号早16天发射。它是唯一一艘访问过天王星和海王星的探测器，为我们提供了这两颗冰巨星的唯一近距离数据。' },
    { name: '新视野号', englishName: 'New Horizons', color: '#FFE66D', radius: 3, orbitRadius: 500, speed: 0.001, phase: 0.25, launchDate: '2006年1月19日', currentDistance: '约80亿公里', description: '新视野号在2015年首次飞越冥王星，为我们揭示了这颗矮行星的真实面貌。它现在正在探索柯伊伯带中的其他天体。' },
    { name: '朱诺号', englishName: 'Juno', color: '#95E1D3', radius: 3, orbitRadius: 320, speed: 0.002, phase: 0.75, launchDate: '2011年8月5日', currentDistance: '围绕木星运行', description: '朱诺号于2016年进入木星轨道，正在研究木星的内部结构、引力场和磁场。它帮助科学家了解这颗气态巨行星的形成和演化。' },
    { name: '卡西尼号', englishName: 'Cassini', color: '#F38181', radius: 3, orbitRadius: 410, speed: 0.0015, phase: 1.2, launchDate: '1997年10月15日', currentDistance: '任务结束（2017年）', description: '卡西尼号对土星及其卫星进行了13年的详细研究。它发现了土卫二恩克拉多斯上的地下海洋，以及土卫六泰坦上的液态甲烷湖泊。' },
    { name: '好奇号', englishName: 'Curiosity', color: '#AA96DA', radius: 3, orbitRadius: 230, speed: 0.003, phase: 0.4, launchDate: '2011年11月26日', currentDistance: '在火星表面', description: '好奇号火星车于2012年登陆火星盖尔陨石坑。它发现了火星曾经存在适宜微生物生存的环境的证据，并一直在研究火星的地质和气候。' },
    { name: '月球 (地球卫星)', englishName: 'Moon', color: '#C9C9C9', radius: 3, orbitRadius: 185, speed: 0.05, phase: 0, launchDate: '自然形成', currentDistance: '38.4万公里', description: '月球是地球唯一的天然卫星，也是人类唯一登陆过的地外天体。它影响着地球的潮汐，其引力使地球的自转轴保持稳定。' }
];

const canvas = document.getElementById('solarSystem');
const ctx = canvas.getContext('2d');
const timeSpeedSlider = document.getElementById('timeSpeed');
const speedValueDisplay = document.getElementById('speedValue');
const infoContent = document.getElementById('infoContent');
const closeInfoBtn = document.getElementById('closeInfo');
const statsDisplay = document.getElementById('statsDisplay');

let currentView = 'solar-system';
let animationId = null;
let satelliteAnimationId = null;
let comparisonAnimationId = null;

function init() {
    setupViewNavigation();
    initSolarSystemView();
    loadStats();
    requestAnimationFrame(animate);
}

function setupViewNavigation() {
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const viewName = btn.dataset.view;
            switchView(viewName);
        });
    });
}

function switchView(viewName) {
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    
    document.querySelector(`[data-view="${viewName}"]`).classList.add('active');
    document.getElementById(`view-${viewName}`).classList.add('active');
    
    currentView = viewName;
    
    if (animationId) cancelAnimationFrame(animationId);
    if (satelliteAnimationId) cancelAnimationFrame(satelliteAnimationId);
    if (comparisonAnimationId) cancelAnimationFrame(comparisonAnimationId);
    
    if (viewName === 'solar-system') {
        initSolarSystemView();
        requestAnimationFrame(animate);
    } else if (viewName === 'satellites') {
        initSatelliteView();
    } else if (viewName === 'comparison') {
        initComparisonView();
    } else if (viewName === 'quiz') {
        initQuizView();
    }
}

let solarSystemState = {
    timeSpeed: 1,
    lastTime: 0,
    isInfoOpen: false,
    scaleFactor: 1
};

function initSolarSystemView() {
    planets.forEach((planet, index) => {
        planet.angle = (index / planets.length) * Math.PI * 2;
        planet.baseOrbitRadius = planet.orbitRadius;
        planet.baseRadius = planet.radius;
    });
    
    solarSystemState.timeSpeed = 1;
    solarSystemState.lastTime = 0;
    solarSystemState.isInfoOpen = false;
    
    resizeSolarSystemCanvas();
    window.addEventListener('resize', resizeSolarSystemCanvas);
}

function resizeSolarSystemCanvas() {
    const container = canvas.parentElement;
    const containerWidth = container.clientWidth;
    const baseHeight = 600;
    
    const maxOrbitRadius = Math.max(...planets.map(p => p.baseOrbitRadius || p.orbitRadius));
    const maxPlanetRadius = Math.max(...planets.map(p => p.baseRadius || p.radius));
    
    const minDimension = Math.min(containerWidth, baseHeight);
    const requiredSpace = (maxOrbitRadius + maxPlanetRadius + 50) * 2;
    solarSystemState.scaleFactor = Math.min(minDimension / requiredSpace, 1);
    
    canvas.width = containerWidth;
    canvas.height = Math.min(baseHeight, minDimension);
    
    planets.forEach(planet => {
        planet.orbitRadius = (planet.baseOrbitRadius || planet.orbitRadius) * solarSystemState.scaleFactor;
        planet.radius = (planet.baseRadius || planet.radius) * solarSystemState.scaleFactor;
    });
}

function animate(timestamp) {
    if (currentView !== 'solar-system') return;
    
    const deltaTime = timestamp - solarSystemState.lastTime;
    solarSystemState.lastTime = timestamp;
    
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    drawStars(ctx, canvas.width, canvas.height);
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    planets.forEach(planet => drawOrbit(ctx, centerX, centerY, planet.orbitRadius));
    drawSun(ctx, centerX, centerY);
    updatePlanets(deltaTime);
    planets.forEach(planet => drawPlanet(ctx, centerX, centerY, planet));
    
    sun.x = centerX;
    sun.y = centerY;
    
    animationId = requestAnimationFrame(animate);
}

function drawStars(ctx, width, height) {
    const starCount = 200;
    ctx.fillStyle = 'white';
    for (let i = 0; i < starCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const size = Math.random() * 1.5;
        const opacity = Math.random() * 0.8 + 0.2;
        ctx.globalAlpha = opacity;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}

function drawSun(ctx, centerX, centerY) {
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, sun.radius * 2);
    gradient.addColorStop(0, '#FFF5E0');
    gradient.addColorStop(0.3, '#FDB813');
    gradient.addColorStop(0.7, '#FF8C00');
    gradient.addColorStop(1, 'rgba(255, 140, 0, 0)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, sun.radius * 2, 0, Math.PI * 2);
    ctx.fill();
    
    const sunGradient = ctx.createRadialGradient(centerX - sun.radius * 0.3, centerY - sun.radius * 0.3, 0, centerX, centerY, sun.radius);
    sunGradient.addColorStop(0, '#FFF5E0');
    sunGradient.addColorStop(0.5, '#FDB813');
    sunGradient.addColorStop(1, '#FF8C00');
    
    ctx.fillStyle = sunGradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, sun.radius, 0, Math.PI * 2);
    ctx.fill();
}

function drawOrbit(ctx, centerX, centerY, orbitRadius) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
    ctx.stroke();
}

function drawPlanet(ctx, centerX, centerY, planet) {
    const x = centerX + Math.cos(planet.angle) * planet.orbitRadius;
    const y = centerY + Math.sin(planet.angle) * planet.orbitRadius;
    
    planet.x = x;
    planet.y = y;
    
    if (planet.hasRings) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(-0.4);
        ctx.strokeStyle = 'rgba(244, 213, 158, 0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, planet.radius * 2, planet.radius * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(244, 213, 158, 0.4)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(0, 0, planet.radius * 2.5, planet.radius * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
    
    const gradient = ctx.createRadialGradient(x - planet.radius * 0.3, y - planet.radius * 0.3, 0, x, y, planet.radius);
    gradient.addColorStop(0, lightenColor(planet.color, 30));
    gradient.addColorStop(1, planet.color);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '11px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(planet.name, x, y + planet.radius + 15);
}

function updatePlanets(deltaTime) {
    if (solarSystemState.timeSpeed > 0) {
        const maxDeltaAngle = 0.3;
        planets.forEach(planet => {
            let deltaAngle = planet.speed * solarSystemState.timeSpeed * deltaTime * 0.06;
            if (deltaAngle > maxDeltaAngle) deltaAngle = maxDeltaAngle;
            planet.angle += deltaAngle;
        });
    }
}

function lightenColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 + (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 + (B < 255 ? (B < 1 ? 0 : B) : 255)).toString(16).slice(1);
}

function closeInfoPanel() {
    infoContent.innerHTML = '<p class="placeholder">点击任意行星查看详细信息</p>';
    solarSystemState.isInfoOpen = false;
}

function showPlanetInfo(planet) {
    infoContent.innerHTML = `
        <div class="planet-info">
            <h3>${planet.name} <span style="font-size: 0.5em; color: #888;">(${planet.englishName})</span></h3>
            <div class="stat"><span class="stat-label">与太阳距离</span><span class="stat-value">${planet.distanceFromSun}</span></div>
            <div class="stat"><span class="stat-label">直径</span><span class="stat-value">${planet.diameter}</span></div>
            <div class="stat"><span class="stat-label">公转周期</span><span class="stat-value">${planet.orbitalPeriod}</span></div>
            <div class="stat"><span class="stat-label">自转周期</span><span class="stat-value">${planet.rotationPeriod}</span></div>
            <div class="stat"><span class="stat-label">卫星数量</span><span class="stat-value">${planet.moons} 颗</span></div>
            <div class="description">${planet.description}</div>
        </div>
    `;
}

function showSunInfo() {
    infoContent.innerHTML = `
        <div class="planet-info">
            <h3>${sun.name} <span style="font-size: 0.5em; color: #888;">(${sun.englishName})</span></h3>
            <div class="stat"><span class="stat-label">类型</span><span class="stat-value">恒星</span></div>
            <div class="stat"><span class="stat-label">直径</span><span class="stat-value">${sun.diameter}</span></div>
            <div class="stat"><span class="stat-label">表面温度</span><span class="stat-value">约5,500°C</span></div>
            <div class="stat"><span class="stat-label">核心温度</span><span class="stat-value">约1,500万°C</span></div>
            <div class="stat"><span class="stat-label">年龄</span><span class="stat-value">约46亿年</span></div>
            <div class="description">${sun.description}</div>
        </div>
    `;
}

function handleSolarSystemClick(event) {
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    for (const planet of planets) {
        const distance = Math.sqrt(Math.pow(clickX - planet.x, 2) + Math.pow(clickY - planet.y, 2));
        if (distance <= planet.radius + 5) {
            showPlanetInfo(planet);
            recordClick(planet.name);
            solarSystemState.isInfoOpen = true;
            return;
        }
    }
    
    const sunDistance = Math.sqrt(Math.pow(clickX - sun.x, 2) + Math.pow(clickY - sun.y, 2));
    if (sunDistance <= sun.radius + 10) {
        showSunInfo();
        recordClick(sun.name);
        solarSystemState.isInfoOpen = true;
        return;
    }
    
    if (solarSystemState.isInfoOpen) closeInfoPanel();
}

async function recordClick(planetName) {
    try {
        const response = await fetch('/api/click', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ planetName })
        });
        if (response.ok) loadStats();
    } catch (error) {
        console.error('记录点击失败:', error);
    }
}

async function loadStats() {
    try {
        const response = await fetch('/api/stats');
        const stats = await response.json();
        
        if (Object.keys(stats).length === 0) {
            statsDisplay.innerHTML = '<div class="no-stats">暂无访问记录</div>';
            return;
        }
        
        const sortedPlanets = Object.entries(stats).sort((a, b) => b[1] - a[1]);
        let html = '<div class="stats-grid">';
        for (const [name, count] of sortedPlanets) {
            html += `<div class="stat-item"><div class="name">${name}</div><div class="count">${count} 次</div></div>`;
        }
        html += '</div>';
        statsDisplay.innerHTML = html;
    } catch (error) {
        console.error('加载统计失败:', error);
        statsDisplay.innerHTML = '<div class="no-stats">加载失败</div>';
    }
}

let satelliteState = {
    canvas: null,
    ctx: null,
    timeSpeed: 1,
    lastTime: 0,
    scaleFactor: 1
};

function initSatelliteView() {
    const satellitesCanvas = document.getElementById('satellitesCanvas');
    const satelliteTimeSpeed = document.getElementById('satelliteTimeSpeed');
    const satelliteSpeedValue = document.getElementById('satelliteSpeedValue');
    const satelliteLegend = document.getElementById('satelliteLegend');
    
    satelliteState.canvas = satellitesCanvas;
    satelliteState.ctx = satellitesCanvas.getContext('2d');
    satelliteState.timeSpeed = 1;
    satelliteState.lastTime = 0;
    
    planets.forEach((planet, index) => {
        planet.angle = (index / planets.length) * Math.PI * 2;
    });
    
    satellites.forEach((sat, index) => {
        sat.angle = sat.phase * Math.PI * 2;
    });
    
    resizeSatelliteCanvas();
    window.addEventListener('resize', resizeSatelliteCanvas);
    
    let legendHtml = '';
    satellites.forEach(sat => {
        legendHtml += `<div class="legend-item"><div class="legend-dot" style="background: ${sat.color}"></div><div class="name">${sat.name}</div></div>`;
    });
    satelliteLegend.innerHTML = legendHtml;
    
    satelliteTimeSpeed.addEventListener('input', (e) => {
        satelliteState.timeSpeed = parseFloat(e.target.value);
        satelliteSpeedValue.textContent = satelliteState.timeSpeed === 0 ? '暂停' : 
            satelliteState.timeSpeed < 1 ? `${satelliteState.timeSpeed.toFixed(1)}x` : `${satelliteState.timeSpeed}x`;
    });
    
    satellitesCanvas.addEventListener('click', handleSatelliteClick);
    
    requestAnimationFrame(animateSatellites);
}

function resizeSatelliteCanvas() {
    const container = satelliteState.canvas.parentElement;
    const containerWidth = container.clientWidth;
    const baseHeight = 500;
    
    const maxOrbitRadius = Math.max(...satellites.map(s => s.orbitRadius));
    const minDimension = Math.min(containerWidth, baseHeight);
    const requiredSpace = (maxOrbitRadius + 50) * 2;
    satelliteState.scaleFactor = Math.min(minDimension / requiredSpace, 1);
    
    satelliteState.canvas.width = containerWidth;
    satelliteState.canvas.height = Math.min(baseHeight, minDimension);
}

function animateSatellites(timestamp) {
    if (currentView !== 'satellites') return;
    
    const deltaTime = timestamp - satelliteState.lastTime;
    satelliteState.lastTime = timestamp;
    
    const sCanvas = satelliteState.canvas;
    const sCtx = satelliteState.ctx;
    
    sCtx.fillStyle = '#0a0a1a';
    sCtx.fillRect(0, 0, sCanvas.width, sCanvas.height);
    
    drawStars(sCtx, sCanvas.width, sCanvas.height);
    
    const centerX = sCanvas.width / 2;
    const centerY = sCanvas.height / 2;
    const scale = satelliteState.scaleFactor;
    
    planets.forEach(planet => drawOrbit(sCtx, centerX, centerY, planet.orbitRadius * scale));
    drawSun(sCtx, centerX, centerY);
    
    if (satelliteState.timeSpeed > 0) {
        planets.forEach(planet => {
            planet.angle += planet.speed * satelliteState.timeSpeed * deltaTime * 0.06;
        });
    }
    
    planets.forEach(planet => {
        const x = centerX + Math.cos(planet.angle) * planet.orbitRadius * scale;
        const y = centerY + Math.sin(planet.angle) * planet.orbitRadius * scale;
        planet.x = x;
        planet.y = y;
        const r = planet.radius * scale;
        
        const gradient = sCtx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
        gradient.addColorStop(0, lightenColor(planet.color, 30));
        gradient.addColorStop(1, planet.color);
        sCtx.fillStyle = gradient;
        sCtx.beginPath();
        sCtx.arc(x, y, r, 0, Math.PI * 2);
        sCtx.fill();
    });
    
    if (satelliteState.timeSpeed > 0) {
        satellites.forEach(sat => {
            sat.angle += sat.speed * satelliteState.timeSpeed * deltaTime * 0.06;
        });
    }
    
    satellites.forEach((sat, index) => {
        const orbitR = sat.orbitRadius * scale;
        sCtx.strokeStyle = `${sat.color}33`;
        sCtx.lineWidth = 1;
        sCtx.setLineDash([5, 5]);
        sCtx.beginPath();
        sCtx.arc(centerX, centerY, orbitR, 0, Math.PI * 2);
        sCtx.stroke();
        sCtx.setLineDash([]);
        
        const x = centerX + Math.cos(sat.angle) * orbitR;
        const y = centerY + Math.sin(sat.angle) * orbitR;
        sat.x = x;
        sat.y = y;
        
        const gradient = sCtx.createRadialGradient(x, y, 0, x, y, sat.radius * 2);
        gradient.addColorStop(0, sat.color);
        gradient.addColorStop(1, 'transparent');
        sCtx.fillStyle = gradient;
        sCtx.beginPath();
        sCtx.arc(x, y, sat.radius * 2, 0, Math.PI * 2);
        sCtx.fill();
        
        sCtx.fillStyle = sat.color;
        sCtx.beginPath();
        sCtx.arc(x, y, sat.radius, 0, Math.PI * 2);
        sCtx.fill();
        
        sCtx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        sCtx.font = '10px Arial';
        sCtx.textAlign = 'center';
        sCtx.fillText(sat.name, x, y + sat.radius + 12);
    });
    
    satelliteAnimationId = requestAnimationFrame(animateSatellites);
}

function handleSatelliteClick(event) {
    const rect = satelliteState.canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    for (const sat of satellites) {
        const distance = Math.sqrt(Math.pow(clickX - sat.x, 2) + Math.pow(clickY - sat.y, 2));
        if (distance <= sat.radius + 8) {
            showSatelliteInfo(sat);
            return;
        }
    }
}

function showSatelliteInfo(sat) {
    const satelliteInfo = document.getElementById('satelliteInfo');
    satelliteInfo.innerHTML = `
        <div class="planet-info">
            <h3>${sat.name} <span style="font-size: 0.5em; color: #888;">(${sat.englishName})</span></h3>
            <div class="stat"><span class="stat-label">发射日期</span><span class="stat-value">${sat.launchDate}</span></div>
            <div class="stat"><span class="stat-label">当前距离</span><span class="stat-value">${sat.currentDistance}</span></div>
            <div class="description">${sat.description}</div>
        </div>
    `;
}

let comparisonState = {
    canvasA: null,
    canvasB: null,
    ctxA: null,
    ctxB: null,
    timeSpeed: 1,
    lastTime: 0,
    planetA: planets[2],
    planetB: planets[3]
};

function initComparisonView() {
    comparisonState.canvasA = document.getElementById('comparisonCanvasA');
    comparisonState.canvasB = document.getElementById('comparisonCanvasB');
    comparisonState.ctxA = comparisonState.canvasA.getContext('2d');
    comparisonState.ctxB = comparisonState.canvasB.getContext('2d');
    
    comparisonState.timeSpeed = 1;
    comparisonState.lastTime = 0;
    comparisonState.planetA = planets[2];
    comparisonState.planetB = planets[3];
    
    resizeComparisonCanvas();
    window.addEventListener('resize', resizeComparisonCanvas);
    
    const planetASelect = document.getElementById('planetA');
    const planetBSelect = document.getElementById('planetB');
    const timeSpeedSlider = document.getElementById('comparisonTimeSpeed');
    const speedValue = document.getElementById('comparisonSpeedValue');
    
    planetASelect.addEventListener('change', () => {
        comparisonState.planetA = planets[parseInt(planetASelect.value)];
        updateComparisonStats();
    });
    
    planetBSelect.addEventListener('change', () => {
        comparisonState.planetB = planets[parseInt(planetBSelect.value)];
        updateComparisonStats();
    });
    
    timeSpeedSlider.addEventListener('input', (e) => {
        comparisonState.timeSpeed = parseFloat(e.target.value);
        speedValue.textContent = comparisonState.timeSpeed === 0 ? '暂停' : 
            comparisonState.timeSpeed < 1 ? `${comparisonState.timeSpeed.toFixed(1)}x` : `${comparisonState.timeSpeed}x`;
    });
    
    updateComparisonStats();
    requestAnimationFrame(animateComparison);
}

function resizeComparisonCanvas() {
    [comparisonState.canvasA, comparisonState.canvasB].forEach(canvas => {
        const container = canvas.parentElement;
        canvas.width = container.clientWidth - 30;
        canvas.height = 400;
    });
}

function animateComparison(timestamp) {
    if (currentView !== 'comparison') return;
    
    const deltaTime = timestamp - comparisonState.lastTime;
    comparisonState.lastTime = timestamp;
    
    drawComparisonView(comparisonState.ctxA, comparisonState.canvasA, comparisonState.planetA, 'A', deltaTime);
    drawComparisonView(comparisonState.ctxB, comparisonState.canvasB, comparisonState.planetB, 'B', deltaTime);
    
    comparisonAnimationId = requestAnimationFrame(animateComparison);
}

function drawComparisonView(ctx, canvas, planet, label, deltaTime) {
    if (!planet.angle) planet.angle = 0;
    
    const maxDeltaAngle = 0.3;
    if (comparisonState.timeSpeed > 0) {
        let deltaAngle = planet.speed * comparisonState.timeSpeed * deltaTime * 0.06;
        if (deltaAngle > maxDeltaAngle) deltaAngle = maxDeltaAngle;
        planet.angle += deltaAngle;
    }
    
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const starCount = 100;
    ctx.fillStyle = 'white';
    for (let i = 0; i < starCount; i++) {
        ctx.globalAlpha = Math.random() * 0.5 + 0.2;
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 1, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = Math.min(canvas.width, canvas.height) / 500;
    const orbitR = 150 * scale;
    
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(centerX, centerY, orbitR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    const sunR = 25 * scale;
    const sunGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, sunR * 1.5);
    sunGrad.addColorStop(0, '#FFF5E0');
    sunGrad.addColorStop(0.5, '#FDB813');
    sunGrad.addColorStop(1, 'rgba(253, 184, 19, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, sunR * 1.5, 0, Math.PI * 2);
    ctx.fill();
    
    const planetX = centerX + Math.cos(planet.angle) * orbitR;
    const planetY = centerY + Math.sin(planet.angle) * orbitR;
    const planetR = Math.max(planet.radius * scale * 1.5, 8);
    
    const planetGrad = ctx.createRadialGradient(planetX - planetR * 0.3, planetY - planetR * 0.3, 0, planetX, planetY, planetR);
    planetGrad.addColorStop(0, lightenColor(planet.color, 30));
    planetGrad.addColorStop(1, planet.color);
    ctx.fillStyle = planetGrad;
    ctx.beginPath();
    ctx.arc(planetX, planetY, planetR, 0, Math.PI * 2);
    ctx.fill();
    
    if (planet.hasRings) {
        ctx.save();
        ctx.translate(planetX, planetY);
        ctx.rotate(-0.4);
        ctx.strokeStyle = 'rgba(244, 213, 158, 0.7)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, planetR * 2, planetR * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(planet.name, planetX, planetY + planetR + 20);
    
    ctx.fillStyle = '#48dbfb';
    ctx.font = '12px Arial';
    ctx.fillText(`公转周期: ${planet.orbitalPeriod}`, centerX, 30);
}

function updateComparisonStats() {
    const statsDiv = document.getElementById('comparisonStats');
    const pA = comparisonState.planetA;
    const pB = comparisonState.planetB;
    
    statsDiv.innerHTML = `
        <div class="stat-item"><div class="name">行星A: ${pA.name}</div><div class="value">公转: ${pA.orbitalPeriod}</div></div>
        <div class="stat-item"><div class="name">行星B: ${pB.name}</div><div class="value">公转: ${pB.orbitalPeriod}</div></div>
        <div class="stat-item"><div class="name">速度比例</div><div class="value">${pA.name} 比 ${pB.name} 快 ${(pB.speed / pA.speed).toFixed(1)} 倍</div></div>
        <div class="stat-item"><div class="name">距离太阳</div><div class="value">${pA.name}: ${pA.distanceFromSun} / ${pB.name}: ${pB.distanceFromSun}</div></div>
    `;
}

let quizState = {
    score: 0,
    highScore: parseInt(localStorage.getItem('solarQuizHighScore') || '0'),
    shuffledPlanets: []
};

function initQuizView() {
    const sortableList = document.getElementById('sortableList');
    const checkAnswerBtn = document.getElementById('checkAnswer');
    const newQuizBtn = document.getElementById('newQuiz');
    const quizScore = document.getElementById('quizScore');
    const quizHighScore = document.getElementById('quizHighScore');
    
    quizState.score = 0;
    quizState.highScore = parseInt(localStorage.getItem('solarQuizHighScore') || '0');
    quizScore.textContent = quizState.score;
    quizHighScore.textContent = quizState.highScore;
    
    startNewQuiz();
    
    checkAnswerBtn.addEventListener('click', checkQuizAnswer);
    newQuizBtn.addEventListener('click', startNewQuiz);
}

function startNewQuiz() {
    const sortableList = document.getElementById('sortableList');
    const quizResult = document.getElementById('quizResult');
    
    quizState.shuffledPlanets = [...planets].sort(() => Math.random() - 0.5);
    
    sortableList.innerHTML = '';
    quizResult.innerHTML = '';
    quizResult.className = 'quiz-result';
    
    quizState.shuffledPlanets.forEach((planet, index) => {
        const item = document.createElement('div');
        item.className = 'sortable-item';
        item.draggable = true;
        item.dataset.index = index;
        item.innerHTML = `
            <div class="sortable-number">${index + 1}</div>
            <div class="sortable-planet" style="background: ${planet.color}; box-shadow: 0 0 10px ${planet.color}55"></div>
            <div class="sortable-name">${planet.name}</div>
            <div class="sortable-order">第 ? 位</div>
        `;
        sortableList.appendChild(item);
    });
    
    setupDragAndDrop();
}

function setupDragAndDrop() {
    const items = document.querySelectorAll('.sortable-item');
    let draggedItem = null;
    
    items.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            draggedItem = item;
            item.classList.add('dragging');
        });
        
        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            document.querySelectorAll('.sortable-item').forEach(i => i.classList.remove('drag-over'));
        });
        
        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            item.classList.add('drag-over');
        });
        
        item.addEventListener('dragleave', () => {
            item.classList.remove('drag-over');
        });
        
        item.addEventListener('drop', (e) => {
            e.preventDefault();
            item.classList.remove('drag-over');
            
            if (draggedItem !== item) {
                const list = document.getElementById('sortableList');
                const items = Array.from(list.children);
                const draggedIndex = items.indexOf(draggedItem);
                const targetIndex = items.indexOf(item);
                
                if (draggedIndex < targetIndex) {
                    list.insertBefore(draggedItem, item.nextSibling);
                } else {
                    list.insertBefore(draggedItem, item);
                }
                
                updateQuizNumbers();
            }
        });
    });
}

function updateQuizNumbers() {
    const items = document.querySelectorAll('.sortable-item');
    items.forEach((item, index) => {
        item.querySelector('.sortable-number').textContent = index + 1;
    });
}

function checkQuizAnswer() {
    const items = document.querySelectorAll('.sortable-item');
    const quizResult = document.getElementById('quizResult');
    const quizScore = document.getElementById('quizScore');
    const quizHighScore = document.getElementById('quizHighScore');
    
    let correctCount = 0;
    
    items.forEach((item, index) => {
        const planetName = item.querySelector('.sortable-name').textContent;
        const correctIndex = planets.findIndex(p => p.name === planetName);
        
        if (correctIndex === index) {
            correctCount++;
            item.classList.add('correct');
            item.classList.remove('incorrect');
            item.querySelector('.sortable-order').textContent = `✓ 第${correctIndex + 1}位`;
        } else {
            item.classList.add('incorrect');
            item.classList.remove('correct');
            item.querySelector('.sortable-order').textContent = `✗ 应为第${correctIndex + 1}位`;
        }
    });
    
    if (correctCount === 8) {
        quizResult.className = 'quiz-result success';
        quizResult.innerHTML = `🎉 恭喜！全部正确！你对太阳系了如指掌！`;
        quizState.score += 10;
        
        if (quizState.score > quizState.highScore) {
            quizState.highScore = quizState.score;
            localStorage.setItem('solarQuizHighScore', quizState.highScore.toString());
            quizHighScore.textContent = quizState.highScore;
        }
    } else {
        quizResult.className = 'quiz-result error';
        quizResult.innerHTML = `答对 ${correctCount}/8，再试一次吧！正确顺序：水星 → 金星 → 地球 → 火星 → 木星 → 土星 → 天王星 → 海王星`;
    }
    
    quizScore.textContent = quizState.score;
}

timeSpeedSlider.addEventListener('input', (e) => {
    solarSystemState.timeSpeed = parseFloat(e.target.value);
    speedValueDisplay.textContent = solarSystemState.timeSpeed === 0 ? '暂停' : 
        solarSystemState.timeSpeed < 1 ? `${solarSystemState.timeSpeed.toFixed(1)}x` : `${solarSystemState.timeSpeed}x`;
});

closeInfoBtn.addEventListener('click', closeInfoPanel);
canvas.addEventListener('click', handleSolarSystemClick);

init();
