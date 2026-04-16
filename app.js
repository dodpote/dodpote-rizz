/**
 * Antigravity Card Studio - Core Application Logic
 */

const state = {
    recipientName: '',
    message: '',
    surpriseText: '',
    activeTheme: 'winter',
    isRevealed: false
};

// DOM Elements
const elements = {
    recipientInput: document.getElementById('recipient-name'),
    messageInput: document.getElementById('birthday-message'),
    surpriseInput: document.getElementById('surprise-text'),
    themeButtons: document.querySelectorAll('.theme-btn'),
    displayName: document.getElementById('display-name'),
    displayMessage: document.getElementById('display-message'),
    displaySurprise: document.getElementById('display-surprise'),
    surpriseContainer: document.getElementById('surprise-container'),
    revealBtn: document.getElementById('reveal-btn'),
    shareBtn: document.getElementById('share-btn'),
    shareToast: document.getElementById('share-success'),
    particleContainer: document.getElementById('particle-container'),
    body: document.body
};

// Initialize App
function init() {
    setupEventListeners();
    checkUrlHash();
    renderParticles();
}

function setupEventListeners() {
    // Input Sync
    elements.recipientInput.addEventListener('input', (e) => {
        state.recipientName = e.target.value;
        updatePreview();
    });

    elements.messageInput.addEventListener('input', (e) => {
        state.message = e.target.value;
        updatePreview();
    });

    elements.surpriseInput.addEventListener('input', (e) => {
        state.surpriseText = e.target.value;
        updatePreview();
    });

    // Theme Switching
    elements.themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme');
            setTheme(theme);
        });
    });

    // Reveal Logic
    elements.revealBtn.addEventListener('click', () => {
        state.isRevealed = true;
        elements.surpriseContainer.classList.remove('hidden');
        elements.revealBtn.classList.add('hidden');
        triggerCelebration();
    });

    // Sharing Logic
    elements.shareBtn.addEventListener('click', generateShareLink);
}

function setTheme(theme) {
    state.activeTheme = theme;
    
    // Update UI
    elements.body.className = `theme-${theme}`;
    elements.themeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-theme') === theme);
    });

    // Reset particles
    renderParticles();
}

function updatePreview() {
    elements.displayName.textContent = state.recipientName || 'Your Name';
    elements.displayMessage.textContent = state.message || 'Wishing you a day as magical and unique as you are. Enjoy every second of your special day!';
    elements.displaySurprise.textContent = state.surpriseText || '✨ Something wonderful is coming your way! ✨';
}

// Particle Engine
let particleInterval;
function renderParticles() {
    clearInterval(particleInterval);
    elements.particleContainer.innerHTML = '';
    
    const count = 50;
    const type = state.activeTheme === 'winter' ? '❄️' : state.activeTheme === 'spring' ? '🌸' : '✨';
    
    for (let i = 0; i < count; i++) {
        createParticle(type);
    }

    particleInterval = setInterval(() => {
        createParticle(type);
        if (elements.particleContainer.children.length > 100) {
            elements.particleContainer.removeChild(elements.particleContainer.firstChild);
        }
    }, 300);
}

function createParticle(symbol) {
    const p = document.createElement('div');
    p.innerHTML = symbol;
    p.style.position = 'absolute';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = '-20px';
    p.style.fontSize = (Math.random() * 10 + 10) + 'px';
    p.style.opacity = Math.random();
    p.style.transition = `top ${Math.random() * 5 + 5}s linear, transform ${Math.random() * 5 + 5}s ease-in-out`;
    p.style.zIndex = '1';
    
    elements.particleContainer.appendChild(p);

    setTimeout(() => {
        p.style.top = '110vh';
        p.style.transform = `translateX(${(Math.random() - 0.5) * 100}px) rotate(${Math.random() * 360}deg)`;
    }, 10);
}

function triggerCelebration() {
    // Burst effect
    for (let i = 0; i < 30; i++) {
        setTimeout(() => createParticle('🎉'), i * 50);
    }
}

// URL Sharing logic (Encoding state in Base64)
function generateShareLink() {
    const data = JSON.stringify({
        n: state.recipientName,
        m: state.message,
        s: state.surpriseText,
        t: state.activeTheme
    });
    
    const encoded = btoa(unescape(encodeURIComponent(data)));
    const url = `${window.location.origin}${window.location.pathname}#card=${encoded}`;
    
    navigator.clipboard.writeText(url).then(() => {
        elements.shareToast.classList.remove('hidden');
        setTimeout(() => elements.shareToast.classList.add('hidden'), 3000);
    });
}

function checkUrlHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#card=')) {
        try {
            const encoded = hash.split('=')[1];
            const decoded = JSON.parse(decodeURIComponent(escape(atob(encoded))));
            
            state.recipientName = decoded.n || '';
            state.message = decoded.m || '';
            state.surpriseText = decoded.s || '';
            
            // Apply state to inputs
            elements.recipientInput.value = state.recipientName;
            elements.messageInput.value = state.message;
            elements.surpriseInput.value = state.surpriseText;
            
            updatePreview();
            setTheme(decoded.t || 'winter');
        } catch (e) {
            console.error('Failed to decode card data', e);
        }
    }
}

// Card rotation effect (Premium touch)
document.addEventListener('mousemove', (e) => {
    const card = document.getElementById('preview-card');
    if (!card) return;
    
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

init();
