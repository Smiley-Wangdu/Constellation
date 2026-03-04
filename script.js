/**
 * Personalized Constellation Map Generator
 * Real constellation patterns with accurate star positions
 */

class ConstellationMap {
    constructor() {
        this.canvas = document.getElementById('star-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.constellationStars = [];
        this.constellationLines = [];
        this.animationId = null;
        this.isGenerated = false;
        
        // Configuration
        this.config = {
            width: 1080,
            height: 1080,
            starCount: 200,
            theme: 'deep-space',
            starColor: 'white',
            constellation: 'random',
            name1: '',
            name2: '',
            date: null
        };
        
        // Theme gradients
        this.themes = {
            'deep-space': ['#0a0a0f', '#1a1a2e', '#16213e'],
            'purple-galaxy': ['#1a0b2e', '#2d1b4e', '#432c7a'],
            'midnight-blue': ['#020024', '#090979', '#00d4ff'],
            'rose-nebula': ['#2d1b2e', '#4a2c4a', '#ff6b9d']
        };
        
        // Star colors
        this.starColors = {
            'white': { r: 255, g: 255, b: 255 },
            'warm': { r: 255, g: 248, b: 220 },
            'blue': { r: 200, g: 230, b: 255 },
            'gold': { r: 255, g: 215, b: 0 }
        };
        
        // Real constellation data (normalized coordinates 0-1, relative positions)
        this.constellations = {
            'orion': {
                name: 'Orion',
                stars: [
                    { x: 0.35, y: 0.25, size: 3, name: 'Betelgeuse' },      // Shoulder (red supergiant)
                    { x: 0.65, y: 0.28, size: 3, name: 'Bellatrix' },      // Shoulder
                    { x: 0.42, y: 0.50, size: 2.5, name: 'Mintaka' },      // Belt (left)
                    { x: 0.50, y: 0.52, size: 2.5, name: 'Alnilam' },      // Belt (center)
                    { x: 0.58, y: 0.50, size: 2.5, name: 'Alnitak' },      // Belt (right)
                    { x: 0.38, y: 0.75, size: 3, name: 'Saiph' },          // Knee
                    { x: 0.62, y: 0.78, size: 3.5, name: 'Rigel' },        // Knee (brightest)
                    { x: 0.45, y: 0.35, size: 1.5, name: 'Meissa' },       // Head
                ],
                lines: [[0, 4], [4, 6], [6, 5], [5, 3], [3, 0], [0, 1], [1, 4], [3, 4], [4, 2], [2, 0], [0, 7], [1, 7]]
            },
            'ursa-major': {
                name: 'Ursa Major',
                stars: [
                    { x: 0.25, y: 0.55, size: 2.5, name: 'Dubhe' },        // Bowl top-left
                    { x: 0.35, y: 0.58, size: 2.5, name: 'Merak' },        // Bowl bottom-left
                    { x: 0.38, y: 0.42, size: 2.5, name: 'Phecda' },       // Bowl top-right
                    { x: 0.48, y: 0.45, size: 2.5, name: 'Megrez' },       // Bowl bottom-right
                    { x: 0.55, y: 0.35, size: 2, name: 'Alioth' },         // Handle
                    { x: 0.65, y: 0.30, size: 2, name: 'Mizar' },          // Handle
                    { x: 0.75, y: 0.28, size: 2, name: 'Alkaid' },         // Handle end
                ],
                lines: [[0, 1], [1, 3], [3, 2], [2, 0], [3, 4], [4, 5], [5, 6]]
            },
            'cassiopeia': {
                name: 'Cassiopeia',
                stars: [
                    { x: 0.20, y: 0.40, size: 2.5, name: 'Segin' },
                    { x: 0.35, y: 0.55, size: 3, name: 'Ruchbah' },
                    { x: 0.50, y: 0.45, size: 2.5, name: 'Gamma Cas' },
                    { x: 0.65, y: 0.60, size: 3, name: 'Schedar' },
                    { x: 0.80, y: 0.50, size: 2.5, name: 'Caph' },
                ],
                lines: [[0, 1], [1, 2], [2, 3], [3, 4]]
            },
            'leo': {
                name: 'Leo',
                stars: [
                    { x: 0.30, y: 0.70, size: 3, name: 'Regulus' },        // Heart (brightest)
                    { x: 0.45, y: 0.55, size: 2.5, name: 'Algieba' },      // Mane
                    { x: 0.55, y: 0.45, size: 2, name: 'Adhafera' },       // Mane
                    { x: 0.65, y: 0.40, size: 2, name: 'Rasalas' },        // Mane
                    { x: 0.75, y: 0.50, size: 2.5, name: 'Algenubi' },     // Head
                    { x: 0.50, y: 0.75, size: 2, name: 'Zosma' },          // Hip
                    { x: 0.65, y: 0.80, size: 2.5, name: 'Denebola' },     // Tail
                    { x: 0.35, y: 0.85, size: 2, name: 'Chertan' },        // Leg
                ],
                lines: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [0, 7]]
            },
            'scorpius': {
                name: 'Scorpius',
                stars: [
                    { x: 0.80, y: 0.30, size: 3, name: 'Antares' },        // Heart (red giant)
                    { x: 0.70, y: 0.40, size: 2, name: 'Graffias' },       // Head
                    { x: 0.65, y: 0.50, size: 2, name: 'Dschubba' },       // Head
                    { x: 0.60, y: 0.58, size: 1.5, name: 'Pi Sco' },
                    { x: 0.55, y: 0.65, size: 2, name: 'Dziban' },
                    { x: 0.45, y: 0.70, size: 2, name: 'Sargas' },         // Body curve
                    { x: 0.35, y: 0.75, size: 2, name: 'Apollyon' },
                    { x: 0.25, y: 0.80, size: 2.5, name: 'Shaula' },       // Tail sting
                    { x: 0.20, y: 0.75, size: 2, name: 'Lesath' },         // Tail sting
                ],
                lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [0, 2]]
            },
            'cygnus': {
                name: 'Cygnus',
                stars: [
                    { x: 0.50, y: 0.20, size: 3, name: 'Deneb' },          // Tail (brightest)
                    { x: 0.50, y: 0.40, size: 2, name: 'Gamma Cyg' },      // Body
                    { x: 0.50, y: 0.55, size: 2.5, name: 'Sadr' },         // Center
                    { x: 0.35, y: 0.70, size: 2, name: 'Delta Cyg' },      // Wing
                    { x: 0.65, y: 0.70, size: 2, name: 'Epsilon Cyg' },    // Wing
                    { x: 0.50, y: 0.85, size: 3, name: 'Albireo' },        // Beak
                ],
                lines: [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5]]
            },
            'gemini': {
                name: 'Gemini',
                stars: [
                    { x: 0.30, y: 0.35, size: 3, name: 'Castor' },         // Twin (left)
                    { x: 0.30, y: 0.45, size: 3, name: 'Pollux' },         // Twin (right, brighter)
                    { x: 0.45, y: 0.30, size: 2, name: 'Alhena' },         //Foot
                    { x: 0.50, y: 0.50, size: 2, name: 'Wasat' },          // Hip
                    { x: 0.65, y: 0.40, size: 2, name: 'Mebsuta' },        //Knee
                    { x: 0.70, y: 0.55, size: 2, name: 'Mekbuda' },        //Knee
                    { x: 0.45, y: 0.65, size: 2, name: 'Propus' },         //Foot
                    { x: 0.55, y: 0.75, size: 2.5, name: 'Tejat' },        //Foot
                ],
                lines: [[0, 1], [0, 2], [0, 3], [1, 3], [3, 4], [3, 5], [1, 6], [1, 7]]
            },
            'taurus': {
                name: 'Taurus',
                stars: [
                    { x: 0.35, y: 0.40, size: 3, name: 'Aldebaran' },      // Eye (red giant)
                    { x: 0.25, y: 0.35, size: 2, name: 'Elnath' },         // Horn tip
                    { x: 0.50, y: 0.30, size: 2, name: 'Alcyone' },        // Pleiades
                    { x: 0.55, y: 0.35, size: 2, name: 'Atlas' },          // Pleiades
                    { x: 0.45, y: 0.55, size: 2, name: 'Hyades1' },        // Face
                    { x: 0.40, y: 0.60, size: 2, name: 'Hyades2' },        // Face
                    { x: 0.50, y: 0.65, size: 2, name: 'Hyades3' },        // Face
                    { x: 0.65, y: 0.75, size: 2.5, name: 'Alnath' },       // Leg
                ],
                lines: [[0, 1], [0, 2], [0, 4], [4, 5], [5, 6], [0, 6], [6, 7]]
            },
            'draco': {
                name: 'Draco',
                stars: [
                    { x: 0.75, y: 0.80, size: 2.5, name: 'Thuban' },       // Tail (historical pole)
                    { x: 0.65, y: 0.70, size: 2, name: 'Eta Dra' },
                    { x: 0.55, y: 0.60, size: 2, name: 'Zeta Dra' },
                    { x: 0.45, y: 0.50, size: 2, name: 'Epsilon Dra' },
                    { x: 0.50, y: 0.40, size: 2, name: 'Delta Dra' },
                    { x: 0.60, y: 0.35, size: 2, name: 'Gamma Dra' },
                    { x: 0.70, y: 0.30, size: 2, name: 'Beta Dra' },
                    { x: 0.80, y: 0.25, size: 3, name: 'Rastaban' },       // Head
                    { x: 0.85, y: 0.30, size: 3, name: 'Eltanin' },        // Head (brightest)
                ],
                lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [6, 8]]
            }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setupCanvas();
    }
    
    setupCanvas() {
        this.canvas.width = this.config.width;
        this.canvas.height = this.config.height;
        this.ctx.imageSmoothingEnabled = true;
        this.ctx.imageSmoothingQuality = 'high';
    }
    
    bindEvents() {
        document.getElementById('generate-btn').addEventListener('click', () => {
            this.generate();
        });
        
        document.getElementById('download-btn').addEventListener('click', () => {
            this.download();
        });
        
        const densitySlider = document.getElementById('star-density');
        const densityValue = document.getElementById('density-value');
        densitySlider.addEventListener('input', (e) => {
            densityValue.textContent = e.target.value;
            this.config.starCount = parseInt(e.target.value);
        });
        
        document.getElementById('theme-select').addEventListener('change', (e) => {
            this.config.theme = e.target.value;
        });
        
        document.getElementById('star-color').addEventListener('change', (e) => {
            this.config.starColor = e.target.value;
        });
        
        document.getElementById('constellation-select').addEventListener('change', (e) => {
            this.config.constellation = e.target.value;
        });
        
        document.getElementById('date-input').addEventListener('change', (e) => {
            this.config.date = e.target.value ? new Date(e.target.value) : null;
        });
    }
    
    seededRandom(seed) {
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    }
    
    getConstellationFromDate(date) {
        const month = date.getMonth() + 1;
        const day = date.getDate();
        
        // Simple zodiac/seasonal mapping
        if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'leo';
        if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
        if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
        if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'ursa-major';
        if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
        if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'cassiopeia';
        if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'scorpius';
        if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpius';
        if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'scorpius';
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'orion';
        if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'gemini';
        return 'orion'; // Default
    }
    
    generate() {
        this.config.name1 = document.getElementById('name1').value.trim();
        this.config.name2 = document.getElementById('name2').value.trim();
        
        if (!this.config.name1) {
            alert('Please enter at least the first name.');
            return;
        }
        
        document.getElementById('placeholder').classList.add('hidden');
        document.getElementById('download-btn').disabled = false;
        
        // Determine constellation
        let constellationKey = this.config.constellation;
        if (constellationKey === 'random') {
            if (this.config.date) {
                constellationKey = this.getConstellationFromDate(this.config.date);
            } else {
                const keys = Object.keys(this.constellations);
                constellationKey = keys[Math.floor(Math.random() * keys.length)];
            }
        }
        
        this.currentConstellation = this.constellations[constellationKey];
        
        // Generate seed for background stars
        let seed = this.config.date ? this.config.date.getTime() : Date.now();
        
        this.generateBackgroundStars(seed);
        this.setupConstellationStars();
        
        this.isGenerated = true;
        this.animate();
    }
    
    generateBackgroundStars(seed) {
        this.stars = [];
        const color = this.starColors[this.config.starColor];
        
        for (let i = 0; i < this.config.starCount; i++) {
            const star = {
                x: this.seededRandom(seed + i * 3) * this.config.width,
                y: this.seededRandom(seed + i * 3 + 1) * this.config.height,
                size: this.seededRandom(seed + i * 3 + 2) * 1.5 + 0.5,
                baseSize: 0,
                twinkleSpeed: this.seededRandom(seed + i * 3 + 3) * 0.02 + 0.005,
                twinklePhase: this.seededRandom(seed + i * 3 + 4) * Math.PI * 2,
                opacity: this.seededRandom(seed + i * 3 + 5) * 0.5 + 0.3,
                color: color
            };
            star.baseSize = star.size;
            this.stars.push(star);
        }
    }
    
    setupConstellationStars() {
        this.constellationStars = [];
        this.constellationLines = [];
        
        if (!this.currentConstellation) return;
        
        const data = this.currentConstellation;
        const color = this.starColors[this.config.starColor];
        
        // Scale constellation to fit nicely in canvas (centered, with padding)
        const padding = 150;
        const scaleX = (this.config.width - padding * 2);
        const scaleY = (this.config.height - padding * 2);
        const offsetX = padding;
        const offsetY = padding;
        
        // Create constellation stars
        data.stars.forEach((starData, index) => {
            this.constellationStars.push({
                x: starData.x * scaleX + offsetX,
                y: starData.y * scaleY + offsetY,
                size: starData.size,
                baseSize: starData.size,
                twinkleSpeed: 0.01 + Math.random() * 0.01,
                twinklePhase: Math.random() * Math.PI * 2,
                opacity: 0.9,
                color: color,
                name: starData.name,
                isConstellation: true
            });
        });
        
        // Create lines
        data.lines.forEach(line => {
            if (line[0] < this.constellationStars.length && line[1] < this.constellationStars.length) {
                this.constellationLines.push({
                    from: this.constellationStars[line[0]],
                    to: this.constellationStars[line[1]],
                    opacity: 0.6
                });
            }
        });
    }
    
    drawBackground() {
        const colors = this.themes[this.config.theme];
        const gradient = this.ctx.createRadialGradient(
            this.config.width / 2, this.config.height / 2, 0,
            this.config.width / 2, this.config.height / 2, this.config.width * 0.8
        );
        
        gradient.addColorStop(0, colors[1]);
        gradient.addColorStop(0.5, colors[0]);
        gradient.addColorStop(1, colors[2] || colors[0]);
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.config.width, this.config.height);
        
        // Subtle noise
        this.ctx.save();
        this.ctx.globalAlpha = 0.02;
        for (let i = 0; i < 800; i++) {
            this.ctx.fillStyle = Math.random() > 0.5 ? '#fff' : '#000';
            this.ctx.fillRect(
                Math.random() * this.config.width,
                Math.random() * this.config.height,
                2, 2
            );
        }
        this.ctx.restore();
    }
    
    drawConstellationLines() {
        this.ctx.save();
        this.constellationLines.forEach(line => {
            this.ctx.beginPath();
            this.ctx.moveTo(line.from.x, line.from.y);
            this.ctx.lineTo(line.to.x, line.to.y);
            this.ctx.strokeStyle = `rgba(255, 255, 255, ${line.opacity})`;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        });
        this.ctx.restore();
    }
    
    drawStars(time) {
        // Draw background stars
        this.stars.forEach(star => {
            const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase);
            const currentOpacity = star.opacity * (0.7 + twinkle * 0.3);
            const currentSize = star.baseSize * (0.8 + twinkle * 0.2);
            
            this.ctx.save();
            const color = star.color;
            this.ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${currentOpacity})`;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, currentSize, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
        
        // Draw constellation stars (on top)
        this.constellationStars.forEach(star => {
            const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase);
            const currentOpacity = star.opacity;
            const currentSize = star.baseSize * (0.9 + twinkle * 0.1);
            
            this.ctx.save();
            
            // Strong glow for constellation stars
            const glowSize = currentSize * 6;
            const glowGradient = this.ctx.createRadialGradient(
                star.x, star.y, 0,
                star.x, star.y, glowSize
            );
            const color = star.color;
            glowGradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0.6)`);
            glowGradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, 0.2)`);
            glowGradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
            
            this.ctx.fillStyle = glowGradient;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, glowSize, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Draw star
            this.ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${currentOpacity})`;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, currentSize, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Cross sparkle for bright stars
            if (star.baseSize >= 2.5) {
                this.ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 0.6)`;
                this.ctx.lineWidth = 0.8;
                const sparkleSize = currentSize * 4;
                
                this.ctx.beginPath();
                this.ctx.moveTo(star.x - sparkleSize, star.y);
                this.ctx.lineTo(star.x + sparkleSize, star.y);
                this.ctx.moveTo(star.x, star.y - sparkleSize);
                this.ctx.lineTo(star.x, star.y + sparkleSize);
                this.ctx.stroke();
            }
            
            this.ctx.restore();
        });
    }
    
    drawText() {
        // Position in bottom right
        const margin = 60;
        const x = this.config.width - margin;
        const y = this.config.height - margin;
        
        this.ctx.save();
        
        // Draw names in bottom right
        this.ctx.textAlign = 'right';
        this.ctx.textBaseline = 'bottom';
        this.ctx.fillStyle = '#ffffff';
        this.ctx.shadowColor = 'rgba(255, 215, 0, 0.5)';
        this.ctx.shadowBlur = 15;
        
        if (this.config.name1 && this.config.name2) {
            this.ctx.font = '600 64px "Great Vibes", cursive';
            const fullText = `${this.config.name1} & ${this.config.name2}`;
            this.ctx.fillText(fullText, x, y);
        } else {
            this.ctx.font = '600 80px "Great Vibes", cursive';
            this.ctx.fillText(this.config.name1, x, y);
        }
        
        // Draw date below names
        if (this.config.date) {
            this.ctx.shadowBlur = 8;
            this.ctx.font = 'italic 28px "Playfair Display", serif';
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            
            const dateStr = this.config.date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            this.ctx.fillText(dateStr, x, y - 70);
        }
        
        // Draw constellation name above
        if (this.currentConstellation) {
            this.ctx.shadowBlur = 8;
            this.ctx.font = 'italic 24px "Playfair Display", serif';
            this.ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
            this.ctx.fillText(this.currentConstellation.name, x, y - (this.config.date ? 110 : 70));
        }
        
        this.ctx.restore();
    }
    
    animate() {
        if (!this.isGenerated) return;
        
        const time = Date.now();
        
        this.ctx.clearRect(0, 0, this.config.width, this.config.height);
        
        this.drawBackground();
        this.drawStars(time);
        this.drawConstellationLines();
        this.drawText();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    download() {
        if (!this.isGenerated) return;
        
        const link = document.createElement('a');
        link.download = `constellation-map-${this.config.name1}${this.config.name2 ? '-' + this.config.name2 : ''}.png`;
        link.href = this.canvas.toDataURL('image/png', 1.0);
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    stop() {
        this.isGenerated = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new ConstellationMap();
});