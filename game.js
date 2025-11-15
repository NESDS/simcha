// Получаем элементы
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');
const backgroundMusic = document.getElementById('backgroundMusic');

// Элементы меню
const mainMenu = document.getElementById('mainMenu');
const howToPlayMenu = document.getElementById('howToPlayMenu');
const settingsMenu = document.getElementById('settingsMenu');
const gameOverElement = document.getElementById('gameOver');

const startBtn = document.getElementById('startBtn');
const howToPlayBtn = document.getElementById('howToPlayBtn');
const settingsBtn = document.getElementById('settingsBtn');
const backFromHowTo = document.getElementById('backFromHowTo');
const backFromSettings = document.getElementById('backFromSettings');
const restartBtn = document.getElementById('restartBtn');
const backToMenu = document.getElementById('backToMenu');

const highScoreElement = document.getElementById('highScore');
const finalScoreElement = document.getElementById('finalScore');
const newRecordText = document.getElementById('newRecordText');
const resetScoreBtn = document.getElementById('resetScoreBtn');

const soundToggle = document.getElementById('soundToggle');
const musicToggle = document.getElementById('musicToggle');

// Функция для адаптивного размера canvas на весь экран
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Вызываем при загрузке и изменении размера окна
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Настройка фоновой музыки
backgroundMusic.volume = 0.3;

// Загрузка фонового изображения
const backgroundImage = new Image();
backgroundImage.src = 'assets/images/фон для игры.jpg';

// Загрузка изображения чайника
const kettleImage = new Image();
kettleImage.src = 'assets/images/злой чайник.png';
kettleImage.onload = () => {
    console.log('✅ Изображение чайника загружено');
};
kettleImage.onerror = () => {
    console.error('❌ Ошибка загрузки изображения чайника');
};

// Звуковая система
class SoundSystem {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.masterVolume = 0.3;
        this.enabled = true;
    }

    setEnabled(enabled) {
        this.enabled = enabled;
        if (!enabled) {
            this.stopBoiling();
        }
    }

    // Звук попадания (удар)
    playHit() {
        if (!this.enabled) return;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(100, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(this.masterVolume * 0.5, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    // Звук успеха (пропуск капли)
    playScore() {
        if (!this.enabled) return;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(this.masterVolume * 0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    // Звук появления капли
    playDrop() {
        if (!this.enabled) return;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(1500, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(300, this.audioContext.currentTime + 0.05);
        
        gainNode.gain.setValueAtTime(this.masterVolume * 0.15, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.05);
    }

    // Звук конца игры
    playGameOver() {
        if (!this.enabled) return;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.3);
        oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.6);
        
        gainNode.gain.setValueAtTime(this.masterVolume * 0.4, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.6);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.6);
    }

    // Фоновый звук кипения
    startBoiling() {
        if (!this.enabled || this.boilingOscillator) return;
        
        this.boilingOscillator = this.audioContext.createOscillator();
        this.boilingGain = this.audioContext.createGain();
        this.boilingFilter = this.audioContext.createBiquadFilter();
        
        this.boilingOscillator.type = 'sawtooth';
        this.boilingOscillator.frequency.setValueAtTime(60, this.audioContext.currentTime);
        
        this.boilingFilter.type = 'lowpass';
        this.boilingFilter.frequency.setValueAtTime(200, this.audioContext.currentTime);
        
        this.boilingOscillator.connect(this.boilingFilter);
        this.boilingFilter.connect(this.boilingGain);
        this.boilingGain.connect(this.audioContext.destination);
        
        this.boilingGain.gain.setValueAtTime(0, this.audioContext.currentTime);
        this.boilingGain.gain.linearRampToValueAtTime(this.masterVolume * 0.1, this.audioContext.currentTime + 0.5);
        
        this.boilingOscillator.start();
        
        // Модуляция звука кипения
        this.modulateBoiling();
    }

    modulateBoiling() {
        if (!this.boilingOscillator) return;
        
        const randomFreq = 60 + Math.random() * 20;
        this.boilingOscillator.frequency.setValueAtTime(randomFreq, this.audioContext.currentTime);
        
        // Сохраняем ID таймера для последующей очистки
        this.boilingTimerId = setTimeout(() => this.modulateBoiling(), 200);
    }

    stopBoiling() {
        // Останавливаем таймер модуляции
        if (this.boilingTimerId) {
            clearTimeout(this.boilingTimerId);
            this.boilingTimerId = null;
        }
        
        if (this.boilingOscillator) {
            this.boilingGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.5);
            this.boilingOscillator.stop(this.audioContext.currentTime + 0.5);
            this.boilingOscillator = null;
        }
    }

    // Звук старта
    playStart() {
        if (!this.enabled) return;
        for (let i = 0; i < 3; i++) {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(400 + i * 200, this.audioContext.currentTime + i * 0.1);
            
            gainNode.gain.setValueAtTime(this.masterVolume * 0.2, this.audioContext.currentTime + i * 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + i * 0.1 + 0.1);
            
            oscillator.start(this.audioContext.currentTime + i * 0.1);
            oscillator.stop(this.audioContext.currentTime + i * 0.1 + 0.1);
        }
    }
}

const soundSystem = new SoundSystem();

// Игровые переменные
let gameRunning = false;
let score = 0;
let lives = 3;
let animationId;
let soundEnabled = true;
let musicEnabled = true;
let invulnerableTimer = 0; // Неуязвимость после столкновения с чайником
let highScore = parseInt(localStorage.getItem('highScore')) || 0;

// Функции меню
function showMenu(menu) {
    mainMenu.classList.add('hidden');
    howToPlayMenu.classList.add('hidden');
    settingsMenu.classList.add('hidden');
    gameOverElement.classList.add('hidden');
    menu.classList.remove('hidden');
}

function updateHighScore() {
    highScoreElement.textContent = highScore;
}

function saveHighScore() {
    localStorage.setItem('highScore', highScore);
}

// Загрузка настроек из localStorage
function loadSettings() {
    soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
    musicEnabled = localStorage.getItem('musicEnabled') !== 'false';
    
    soundSystem.setEnabled(soundEnabled);
    
    if (soundToggle) {
        soundToggle.textContent = soundEnabled ? 'ВКЛ' : 'ВЫКЛ';
        soundToggle.classList.toggle('off', !soundEnabled);
    }
    
    if (musicToggle) {
        musicToggle.textContent = musicEnabled ? 'ВКЛ' : 'ВЫКЛ';
        musicToggle.classList.toggle('off', !musicEnabled);
    }
    
    if (soundBtn) {
        soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
        soundBtn.classList.toggle('muted', !soundEnabled);
    }
    
    updateHighScore();
}

// Класс для злого чайника
class AngryKettle {
    constructor() {
        this.x = canvas.width / 2;
        this.y = 80;
        this.width = 120;
        this.height = 100;
        this.angle = 0;
        this.shakeIntensity = 0;
        this.steamParticles = [];
        this.speed = 2;
        this.targetX = this.x;
        this.targetY = this.y;
    }

    update(playerX, playerY) {
        // Чайник следует за игроком, но с задержкой
        const dx = playerX - this.x;
        const dy = playerY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 5) {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }

        // Ограничиваем движение чайника внутри canvas
        this.x = Math.max(60, Math.min(canvas.width - 60, this.x));
        this.y = Math.max(60, Math.min(canvas.height - 60, this.y));
        
        // Анимация тряски
        this.angle = Math.sin(Date.now() / 100) * 0.1;
        this.shakeIntensity = Math.sin(Date.now() / 50) * 3;
        
        // Генерация пара
        if (Math.random() < 0.3) {
            this.steamParticles.push({
                x: this.x + Math.random() * 40 - 20,
                y: this.y - 20,
                size: Math.random() * 15 + 5,
                opacity: 1,
                speedY: -Math.random() * 2 - 1
            });
        }

        // Обновление частиц пара
        this.steamParticles.forEach((particle, index) => {
            particle.y += particle.speedY;
            particle.x += (Math.random() - 0.5) * 2;
            particle.opacity -= 0.02;
            particle.size += 0.5;

            if (particle.opacity <= 0) {
                this.steamParticles.splice(index, 1);
            }
        });
    }

    collidesWith(player) {
        const dx = this.x - (player.x + player.width / 2);
        const dy = this.y - (player.y + player.height / 2);
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < 60; // Радиус столкновения
    }

    draw() {
        if (frameCounter <= 3) {
            console.log(`🫖 Рисуем чайник на (${Math.round(this.x)}, ${Math.round(this.y)}), изображение загружено: ${kettleImage.complete}`);
        }
        
        ctx.save();
        ctx.translate(this.x + this.shakeIntensity, this.y);
        ctx.rotate(this.angle);

        // Рисуем пар
        this.steamParticles.forEach(particle => {
            ctx.globalAlpha = particle.opacity;
            ctx.fillStyle = 'rgba(200, 200, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(particle.x - this.x, particle.y - this.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.globalAlpha = 1;

        // Рисуем изображение чайника
        if (kettleImage.complete) {
            ctx.drawImage(kettleImage, -this.width / 2, -this.height / 2, this.width, this.height);
        } else {
            // Если изображение еще не загрузилось, рисуем простой placeholder
            ctx.fillStyle = '#8B0000';
            ctx.beginPath();
            ctx.ellipse(0, 0, 60, 50, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }
}

// Класс для игрока (чашка)
class Player {
    constructor() {
        this.width = 60;
        this.height = 70;
        this.x = canvas.width / 2 - this.width / 2;
        this.y = canvas.height / 2 - this.height / 2;
        this.speed = 5;
        this.moveLeft = false;
        this.moveRight = false;
        this.moveUp = false;
        this.moveDown = false;
    }

    update() {
        if (this.moveLeft && this.x > 0) {
            this.x -= this.speed;
        }
        if (this.moveRight && this.x < canvas.width - this.width) {
            this.x += this.speed;
        }
        if (this.moveUp && this.y > 0) {
            this.y -= this.speed;
        }
        if (this.moveDown && this.y < canvas.height - this.height) {
            this.y += this.speed;
        }
    }

    draw() {
        if (frameCounter <= 3) {
            console.log(`☕ Рисуем игрока на (${Math.round(this.x)}, ${Math.round(this.y)})`);
        }
        
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);

        // Тело чашки
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.moveTo(-25, -30);
        ctx.lineTo(-30, 30);
        ctx.lineTo(30, 30);
        ctx.lineTo(25, -30);
        ctx.closePath();
        ctx.fill();

        // Обводка чашки
        ctx.strokeStyle = '#DAA520';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Ручка чашки
        ctx.strokeStyle = '#DAA520';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(30, 0, 15, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();

        // Блеск
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.ellipse(-10, -10, 8, 15, -0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

// Класс для падающих капель
class Drop {
    constructor(x, y, type = 'normal') {
        this.x = x;
        this.y = y;
        this.width = 20;
        this.height = 30;
        this.speed = 8 + Math.random() * 4; // Очень быстрые капли!
        this.wobble = Math.random() * Math.PI * 2;
        this.type = type; // 'normal', 'golden', 'poison'
        
        // Настройки в зависимости от типа
        if (type === 'golden') {
            this.width = 25;
            this.height = 35;
            this.points = 50;
        } else if (type === 'poison') {
            this.width = 22;
            this.height = 32;
            this.points = 0;
        } else {
            this.points = 10;
        }
    }

    update() {
        this.y += this.speed;
        this.wobble += 0.15;
        this.x += Math.sin(this.wobble) * 2;
    }

    draw() {
        ctx.save();
        
        if (this.type === 'golden') {
            // Золотая капля
            // Свечение
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.width);
            gradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
            gradient.addColorStop(0.5, 'rgba(255, 215, 0, 0.5)');
            gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.width * 1.5, 0, Math.PI * 2);
            ctx.fill();
            
            // Сама капля
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.ellipse(this.x, this.y, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Блеск
            ctx.fillStyle = 'rgba(255, 255, 200, 0.9)';
            ctx.beginPath();
            ctx.arc(this.x - 3, this.y - 5, 5, 0, Math.PI * 2);
            ctx.fill();
            
            // Символ
            ctx.fillStyle = '#FFA500';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('💎', this.x, this.y);
            
        } else if (this.type === 'poison') {
            // Ядовитая капля
            // Свечение
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.width);
            gradient.addColorStop(0, 'rgba(128, 0, 128, 0.6)');
            gradient.addColorStop(0.5, 'rgba(128, 0, 128, 0.3)');
            gradient.addColorStop(1, 'rgba(128, 0, 128, 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.width * 1.3, 0, Math.PI * 2);
            ctx.fill();
            
            // Сама капля
            ctx.fillStyle = '#8B008B';
            ctx.beginPath();
            ctx.ellipse(this.x, this.y, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Темный центр
            ctx.fillStyle = '#4B0082';
            ctx.beginPath();
            ctx.ellipse(this.x, this.y, this.width / 4, this.height / 4, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Символ черепа
            ctx.fillStyle = '#FF00FF';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('☠', this.x, this.y);
            
        } else {
            // Обычная голубая капля
            ctx.fillStyle = '#00BFFF';
            ctx.beginPath();
            ctx.ellipse(this.x, this.y, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
            ctx.fill();

            // Блеск на капле
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(this.x - 3, this.y - 5, 4, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }

    isOffScreen() {
        return this.y > canvas.height;
    }

    collidesWith(player) {
        return (
            this.x > player.x &&
            this.x < player.x + player.width &&
            this.y + this.height / 2 > player.y &&
            this.y < player.y + player.height
        );
    }
}

// Создаем объекты игры
let kettle = new AngryKettle();
let player = new Player();
let drops = [];
let dropSpawnTimer = 0;
let particles = []; // Частицы для эффектов
let floatingTexts = []; // Всплывающий текст
let frameCounter = 0; // Счетчик кадров для отладки

// Класс частиц для эффектов
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = (Math.random() - 0.5) * 8 - 2;
        this.size = Math.random() * 6 + 3;
        this.color = color;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.02;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.3; // Гравитация
        this.life -= this.decay;
        this.size *= 0.96;
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    
    isDead() {
        return this.life <= 0;
    }
}

// Класс для всплывающего текста
class FloatingText {
    constructor(x, y, text, color) {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.life = 1;
        this.vy = -2;
    }
    
    update() {
        this.y += this.vy;
        this.life -= 0.02;
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 3;
        ctx.strokeText(this.text, this.x, this.y);
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
    }
    
    isDead() {
        return this.life <= 0;
    }
}

// Функция создания золотых частиц
function createGoldenParticles(x, y) {
    for (let i = 0; i < 20; i++) {
        particles.push(new Particle(x, y, '#FFD700'));
        particles.push(new Particle(x, y, '#FFA500'));
    }
    // Добавляем всплывающий текст
    floatingTexts.push(new FloatingText(x, y, '+50', '#FFD700'));
}

// Управление
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        player.moveLeft = true;
    }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        player.moveRight = true;
    }
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        player.moveUp = true;
    }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        player.moveDown = true;
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        player.moveLeft = false;
    }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        player.moveRight = false;
    }
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        player.moveUp = false;
    }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        player.moveDown = false;
    }
});

// Функция обновления очков и жизней
function updateUI() {
    scoreElement.textContent = score;
    livesElement.textContent = '❤️'.repeat(lives);
}

// Функция создания капель
function spawnDrop() {
    const x = kettle.x + (Math.random() - 0.5) * 100;
    
    // Определяем тип капли
    const rand = Math.random();
    let type = 'normal';
    
    if (rand < 0.05) { // 5% шанс золотой капли
        type = 'golden';
    } else if (rand < 0.12) { // 7% шанс ядовитой капли
        type = 'poison';
    }
    
    drops.push(new Drop(x, kettle.y + 50, type));
    soundSystem.playDrop();
}

// Основной игровой цикл
function gameLoop() {
    if (!gameRunning) return;

    // Отладка первых 3 кадров
    frameCounter++;
    if (frameCounter <= 3) {
        console.log(`🎬 Кадр ${frameCounter}: gameRunning=${gameRunning}, player=(${Math.round(player.x)},${Math.round(player.y)}), kettle=(${Math.round(kettle.x)},${Math.round(kettle.y)})`);
    }

    // Очистка canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Отрисовка фонового изображения
    if (backgroundImage.complete) {
        ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
    }

    // Обновление игрока
    player.update();

    // Обновление чайника (следует за игроком)
    // Скорость чайника увеличивается с ростом очков
    kettle.speed = 2 + Math.min(score / 100, 2); // Максимум 4
    kettle.update(player.x + player.width / 2, player.y + player.height / 2);

    // Уменьшаем таймер неуязвимости
    if (invulnerableTimer > 0) {
        invulnerableTimer--;
    }

    // Проверка столкновения чайника с игроком
    if (kettle.collidesWith(player) && invulnerableTimer === 0) {
        lives--;
        soundSystem.playHit();
        updateUI();
        invulnerableTimer = 60; // 1 секунда неуязвимости
        
        // Отбрасываем игрока от чайника
        const dx = (player.x + player.width / 2) - kettle.x;
        const dy = (player.y + player.height / 2) - kettle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 0) {
            player.x += (dx / distance) * 100;
            player.y += (dy / distance) * 100;
            
            // Ограничиваем позицию игрока
            player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
            player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));
        }

        if (lives <= 0) {
            endGame();
            return;
        }
    }

    // Создание новых капель (чаще!)
    dropSpawnTimer++;
    if (dropSpawnTimer > 30 - Math.min(score / 2, 15)) { // Капли появляются чаще
        spawnDrop();
        dropSpawnTimer = 0;
    }

    // Обновление капель
    drops.forEach((drop, index) => {
        drop.update();

        // Проверка столкновения с игроком
        if (drop.collidesWith(player)) {
            drops.splice(index, 1);
            
            if (drop.type === 'golden') {
                // Золотая капля
                score += drop.points;
                soundSystem.playScore();
                // Визуальный эффект золотой капли
                createGoldenParticles(drop.x, drop.y);
            } else if (drop.type === 'poison') {
                // Ядовитая капля - отнимает жизнь
                if (invulnerableTimer === 0) {
                    lives--;
                    soundSystem.playHit();
                    invulnerableTimer = 60; // 1 секунда неуязвимости
                    
                    if (lives <= 0) {
                        endGame();
                        return;
                    }
                }
            } else {
                // Обычная капля
                score += drop.points;
                soundSystem.playScore();
            }
            
            updateUI();
        }

        // Удаление капель за экраном
        if (drop.isOffScreen()) {
            drops.splice(index, 1);
        }
    });

    // Обновление частиц
    particles.forEach((particle, index) => {
        particle.update();
        if (particle.isDead()) {
            particles.splice(index, 1);
        }
    });
    
    // Обновление всплывающего текста
    floatingTexts.forEach((text, index) => {
        text.update();
        if (text.isDead()) {
            floatingTexts.splice(index, 1);
        }
    });

    // === ОТРИСОВКА ===
    
    // Рисуем чайника
    kettle.draw();
    
    // Рисуем капли
    drops.forEach(drop => drop.draw());
    
    // Рисуем частицы
    particles.forEach(particle => particle.draw());
    
    // Рисуем всплывающий текст
    floatingTexts.forEach(text => text.draw());
    
    // Визуальный эффект неуязвимости (мигание) для игрока
    if (invulnerableTimer > 0) {
        // Мигающая граница
        if (invulnerableTimer % 10 < 5) {
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 4;
            ctx.setLineDash([5, 5]);
            ctx.strokeRect(player.x - 5, player.y - 5, player.width + 10, player.height + 10);
            ctx.setLineDash([]);
        }
        // Полупрозрачность
        if (invulnerableTimer % 10 < 5) {
            ctx.globalAlpha = 0.5;
        }
    }
    
    // Рисуем игрока поверх всего
    player.draw();
    
    // Сбрасываем прозрачность
    ctx.globalAlpha = 1;
    
    // Предупреждение о близости чайника
    const distanceToKettle = Math.sqrt(
        Math.pow((player.x + player.width / 2) - kettle.x, 2) +
        Math.pow((player.y + player.height / 2) - kettle.y, 2)
    );
    if (distanceToKettle < 150 && invulnerableTimer === 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 0, 0, ' + (1 - distanceToKettle / 150) + ')';
        ctx.lineWidth = 5;
        ctx.setLineDash([10, 10]);
        ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
        ctx.setLineDash([]);
        ctx.restore();
    }

    animationId = requestAnimationFrame(gameLoop);
}

// Начало игры
function startGame() {
    console.log('🎮 Запуск игры...');
    
    // ВАЖНО: сначала устанавливаем флаг, чтобы остановить анимацию меню
    gameRunning = true;
    
    // Останавливаем анимацию меню
    if (menuAnimationId) {
        cancelAnimationFrame(menuAnimationId);
        menuAnimationId = null;
    }
    
    score = 0;
    lives = 3;
    drops = [];
    particles = [];
    floatingTexts = [];
    dropSpawnTimer = 0;
    invulnerableTimer = 120; // Начальная неуязвимость 2 секунды
    frameCounter = 0; // Сброс счетчика кадров
    player.x = canvas.width / 2 - player.width / 2;
    player.y = canvas.height / 2 - player.height / 2;
    kettle.x = canvas.width / 2;
    kettle.y = 80;
    kettle.steamParticles = []; // Очищаем частицы пара
    
    console.log('📍 Позиция игрока:', player.x, player.y);
    console.log('📍 Позиция чайника:', kettle.x, kettle.y);
    console.log('🖼️ Изображение чайника загружено:', kettleImage.complete);
    
    updateUI();
    
    // Скрываем все меню
    mainMenu.classList.add('hidden');
    howToPlayMenu.classList.add('hidden');
    settingsMenu.classList.add('hidden');
    gameOverElement.classList.add('hidden');
    
    soundSystem.playStart();
    soundSystem.startBoiling();
    
    // Запуск фоновой музыки
    if (musicEnabled) {
        backgroundMusic.play().catch(e => console.log('Автовоспроизведение заблокировано:', e));
    }
    
    console.log('▶️ Запуск игрового цикла...');
    gameLoop();
}

// Конец игры
function endGame() {
    gameRunning = false;
    
    // Останавливаем игровой цикл
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    
    soundSystem.stopBoiling();
    soundSystem.playGameOver();
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    
    finalScoreElement.textContent = score;
    
    // Проверка нового рекорда
    if (score > highScore) {
        highScore = score;
        saveHighScore();
        updateHighScore();
        newRecordText.classList.remove('hidden');
    } else {
        newRecordText.classList.add('hidden');
    }
    
    showMenu(gameOverElement);
    
    // Небольшая задержка перед запуском анимации меню
    setTimeout(() => {
        if (!gameRunning) {
            drawMenuBackground();
        }
    }, 100);
}

// События кнопок меню
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

howToPlayBtn.addEventListener('click', () => {
    showMenu(howToPlayMenu);
});

settingsBtn.addEventListener('click', () => {
    showMenu(settingsMenu);
});

backFromHowTo.addEventListener('click', () => {
    showMenu(mainMenu);
});

backFromSettings.addEventListener('click', () => {
    showMenu(mainMenu);
});

backToMenu.addEventListener('click', () => {
    // Убеждаемся, что игра остановлена
    gameRunning = false;
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    soundSystem.stopBoiling();
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    
    showMenu(mainMenu);
    drawMenuBackground();
});

// Кнопка звука в игре
const soundBtn = document.getElementById('soundBtn');
soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundSystem.setEnabled(soundEnabled);
    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
    soundBtn.classList.toggle('muted', !soundEnabled);
    localStorage.setItem('soundEnabled', soundEnabled);
});

// Переключатель звука в настройках
soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundSystem.setEnabled(soundEnabled);
    soundToggle.textContent = soundEnabled ? 'ВКЛ' : 'ВЫКЛ';
    soundToggle.classList.toggle('off', !soundEnabled);
    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
    soundBtn.classList.toggle('muted', !soundEnabled);
    localStorage.setItem('soundEnabled', soundEnabled);
});

// Переключатель музыки в настройках
musicToggle.addEventListener('click', () => {
    musicEnabled = !musicEnabled;
    musicToggle.textContent = musicEnabled ? 'ВКЛ' : 'ВЫКЛ';
    musicToggle.classList.toggle('off', !musicEnabled);
    localStorage.setItem('musicEnabled', musicEnabled);
    
    // Управление фоновой музыкой
    if (musicEnabled && gameRunning) {
        backgroundMusic.play().catch(e => console.log('Ошибка воспроизведения:', e));
    } else {
        backgroundMusic.pause();
    }
});

// Сброс рекорда
resetScoreBtn.addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите сбросить рекорд?')) {
        highScore = 0;
        saveHighScore();
        updateHighScore();
    }
});

// Инициализация
updateUI();
loadSettings();

// Отрисовка начального экрана с анимацией
let menuAnimationId;
function drawMenuBackground() {
    // Останавливаем предыдущую анимацию меню
    if (menuAnimationId) {
        cancelAnimationFrame(menuAnimationId);
        menuAnimationId = null;
    }
    
    // Не запускаем анимацию меню, если игра запущена
    if (gameRunning) return;
    
    function animate() {
        // Проверяем, что игра не запущена
        if (!gameRunning) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (backgroundImage.complete) {
                ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
            }
            
            // Анимация чайника и чашки на фоне
            const tempKettleX = canvas.width / 2;
            const tempKettleY = canvas.height / 3;
            
            // Временно сохраняем позиции
            const oldKettleX = kettle.x;
            const oldKettleY = kettle.y;
            const oldPlayerX = player.x;
            const oldPlayerY = player.y;
            
            kettle.x = tempKettleX;
            kettle.y = tempKettleY;
            kettle.angle = Math.sin(Date.now() / 100) * 0.1;
            kettle.shakeIntensity = Math.sin(Date.now() / 50) * 3;
            
            // Генерация пара
            if (Math.random() < 0.3) {
                kettle.steamParticles.push({
                    x: kettle.x + Math.random() * 40 - 20,
                    y: kettle.y - 20,
                    size: Math.random() * 15 + 5,
                    opacity: 1,
                    speedY: -Math.random() * 2 - 1
                });
            }
            
            // Обновление пара
            kettle.steamParticles.forEach((particle, index) => {
                particle.y += particle.speedY;
                particle.x += (Math.random() - 0.5) * 2;
                particle.opacity -= 0.02;
                particle.size += 0.5;
                if (particle.opacity <= 0) {
                    kettle.steamParticles.splice(index, 1);
                }
            });
            
            kettle.draw();
            
            player.x = canvas.width / 2 - player.width / 2;
            player.y = canvas.height * 2 / 3 - player.height / 2;
            player.draw();
            
            // Восстанавливаем позиции
            kettle.x = oldKettleX;
            kettle.y = oldKettleY;
            player.x = oldPlayerX;
            player.y = oldPlayerY;
            
            menuAnimationId = requestAnimationFrame(animate);
        } else {
            // Если игра запустилась, очищаем ID анимации меню
            menuAnimationId = null;
        }
    }
    
    animate();
}

// Ждем загрузки фона перед отрисовкой
backgroundImage.onload = () => {
    drawMenuBackground();
};
if (backgroundImage.complete) {
    drawMenuBackground();
}

