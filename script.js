// Initialize app
let isLoggedIn = false;
let currentUser = '';

// Dark/Light mode toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load theme preference
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Login functionality
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const guestBtn = document.querySelector('.btn-guest');
const logoutBtn = document.getElementById('logoutBtn');
const userName = document.getElementById('userName');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    isLoggedIn = true;
    currentUser = email.split('@')[0]; // Get username from email
    updateLoginUI();
    loginModal.classList.add('hidden');
    
    alert(`Welcome back, ${currentUser}! Ready to play FIFA 25?`);
});

guestBtn.addEventListener('click', () => {
    isLoggedIn = true;
    currentUser = 'Guest';
    updateLoginUI();
    loginModal.classList.add('hidden');
    
    alert('Welcome, Guest! Enjoy FIFA 25!');
});

logoutBtn.addEventListener('click', () => {
    isLoggedIn = false;
    currentUser = '';
    updateLoginUI();
    loginModal.classList.remove('hidden');
    alert('You have been logged out. See you soon!');
});

function updateLoginUI() {
    if (isLoggedIn) {
        userName.textContent = `Welcome, ${currentUser}`;
        logoutBtn.style.display = 'block';
    } else {
        userName.textContent = '';
        logoutBtn.style.display = 'none';
    }
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.querySelector('.floating-particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: var(--accent-cyan);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5 + 0.3};
            animation: float-particle ${Math.random() * 5 + 5}s infinite;
            box-shadow: 0 0 ${Math.random() * 10 + 5}px var(--accent-cyan);
        `;

        particlesContainer.appendChild(particle);
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Don't prevent default for footer links
        if (!this.getAttribute('href').includes('privacy') && !this.getAttribute('href').includes('terms')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Button click handlers
document.querySelectorAll('.cta-btn').forEach(button => {
    button.addEventListener('click', function() {
        if (isLoggedIn) {
            alert(`🎮 Let's play FIFA 25, ${currentUser}! 🎮`);
        } else {
            alert('Please login or continue as guest to start playing!');
            loginModal.classList.remove('hidden');
        }
    });
});

// Add scroll animation
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.7)';
    } else {
        navbar.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.5)';
    }
});

// Add mouse trail effect
let mouseTrailEnabled = true;
document.addEventListener('mousemove', function(e) {
    if (!mouseTrailEnabled) return;
    
    const x = e.clientX;
    const y = e.clientY;
    
    // Create a small glow effect
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid var(--accent-cyan);
        border-radius: 50%;
        left: ${x - 10}px;
        top: ${y - 10}px;
        pointer-events: none;
        animation: fadeOut 1s ease-out forwards;
        box-shadow: 0 0 10px var(--accent-cyan);
        z-index: 3;
    `;

    document.body.appendChild(glow);
    
    setTimeout(() => glow.remove(), 1000);
});

// Add keyframes for fade out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0.5);
        }
    }
`;
document.head.appendChild(style);

// Initialize particles on load
document.addEventListener('DOMContentLoaded', createParticles);

// Disable mouse trail on mobile
if (window.innerWidth < 768) {
    mouseTrailEnabled = false;
}
