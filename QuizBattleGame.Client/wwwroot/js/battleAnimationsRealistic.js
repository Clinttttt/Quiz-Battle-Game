// wwwroot/js/battleAnimationsRealistic.js

// Make sure anime.js is included:
// <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>

// Update background based on stage
window.updateBackground = function (backgroundType) {
    const container = document.getElementById('battleContainer');
    if (!container) return;

    // Set background data attribute
    container.setAttribute('data-background', backgroundType);

    // Animate background transition
    const layers = document.querySelectorAll('.background-layer');
    anime({
        targets: layers,
        opacity: [0, 1],
        duration: 1500,
        easing: 'easeInOutQuad',
        delay: anime.stagger(200)
    });
};

// Hit animation with screen shake
window.triggerHitAnimation = function () {
    // Shake enemy
    anime({
        targets: '#enemySprite',
        translateX: [
            { value: -35, duration: 60 },
            { value: 35, duration: 60 },
            { value: -30, duration: 60 },
            { value: 30, duration: 60 },
            { value: 0, duration: 60 }
        ],
        easing: 'easeInOutSine'
    });

    // Flash enemy red
    const enemyImage = document.querySelector('#enemySprite .enemy-image');
    if (enemyImage) {
        anime({
            targets: enemyImage,
            filter: [
                { value: 'brightness(2) saturate(2) hue-rotate(10deg)', duration: 100 },
                { value: 'brightness(1) saturate(1) hue-rotate(0deg)', duration: 100 }
            ],
            loop: 2,
            easing: 'linear'
        });
    }

    // Screen shake
    anime({
        targets: '.game-area',
        translateX: [
            { value: -10, duration: 50 },
            { value: 10, duration: 50 },
            { value: -8, duration: 50 },
            { value: 8, duration: 50 },
            { value: 0, duration: 50 }
        ],
        easing: 'easeInOutSine'
    });

    // Damage number popup
    createDamageNumber();

    // Impact particles
    createImpactParticles();
};

// Miss animation
window.triggerMissAnimation = function () {
    // Enemy dodge
    anime({
        targets: '#enemySprite',
        translateY: [
            { value: -60, duration: 250, easing: 'easeOutQuad' },
            { value: 0, duration: 250, easing: 'easeInQuad' }
        ]
    });

    // Show "MISS!" text
    showFloatingText('MISS!', '#ff6b6b', '4rem');
};

// Defeat animation
window.triggerDefeatAnimation = function () {
    // Enemy fade and spin
    anime({
        targets: '#enemySprite',
        rotate: '3turn',
        scale: [1, 0],
        opacity: [1, 0],
        duration: 1500,
        easing: 'easeInQuad'
    });

    // Victory explosion
    createVictoryExplosion();
};

// Update health bar
window.updateHealthBar = function (healthPercent) {
    anime({
        targets: '#enemyHealthBar',
        width: healthPercent + '%',
        duration: 600,
        easing: 'easeInOutQuad'
    });

    // Pulse when low health
    if (healthPercent < 30) {
        anime({
            targets: '#enemyHealthBar',
            scale: [1, 1.02, 1],
            duration: 500,
            loop: true,
            easing: 'easeInOutSine'
        });
    }
};

// Character walking animation
window.animateCharacterWalk = function (fromPosition, toPosition) {
    const container = document.getElementById('characterContainer');
    if (!container) return;

    // Smooth movement
    anime({
        targets: container,
        left: toPosition + '%',
        duration: 2000,
        easing: 'linear'
    });

    // Dust particles behind character
    createWalkingDust(fromPosition, toPosition);
};

// Helper: Create damage number
function createDamageNumber() {
    const damageText = document.createElement('div');
    const damage = Math.floor(Math.random() * 20) + 15;
    damageText.textContent = `-${damage}`;
    damageText.style.cssText = `
        position: fixed;
        top: 35%;
        left: 50%;
        transform: translateX(-50%);
        font-size: 3.5rem;
        font-weight: bold;
        color: #fff;
        text-shadow: 3px 3px 10px rgba(231, 76, 60, 0.8);
        z-index: 1000;
        pointer-events: none;
    `;
    document.body.appendChild(damageText);

    anime({
        targets: damageText,
        translateY: -120,
        opacity: [1, 0],
        scale: [1, 1.5],
        duration: 1800,
        easing: 'easeOutQuad',
        complete: function () {
            damageText.remove();
        }
    });
}

// Helper: Impact particles
function createImpactParticles() {
    const container = document.body;
    const particleCount = 15;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.4;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 8px;
            height: 8px;
            background: ${['#e74c3c', '#f39c12', '#fff', '#ff6b6b'][Math.floor(Math.random() * 4)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 999;
            box-shadow: 0 0 10px currentColor;
        `;

        container.appendChild(particle);

        anime({
            targets: particle,
            translateX: (Math.random() - 0.5) * 300,
            translateY: (Math.random() - 0.5) * 300,
            opacity: [1, 0],
            scale: [1, 0],
            duration: 1000 + Math.random() * 500,
            delay: Math.random() * 100,
            easing: 'easeOutExpo',
            complete: function () {
                particle.remove();
            }
        });
    }
}

// Helper: Victory explosion
function createVictoryExplosion() {
    const container = document.body;
    const particleCount = 60;
    const emojis = ['⭐', '✨', '💫', '🎉', '🎊', '🏆', '✓'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.cssText = `
            position: fixed;
            font-size: 2rem;
            pointer-events: none;
            z-index: 999;
            left: ${window.innerWidth / 2}px;
            top: ${window.innerHeight / 2 - 100}px;
        `;

        container.appendChild(particle);

        anime({
            targets: particle,
            translateX: (Math.random() - 0.5) * 600,
            translateY: (Math.random() - 0.5) * 600 - 200,
            rotate: Math.random() * 1080,
            opacity: [1, 0],
            scale: [1, 0.5],
            duration: 2500,
            delay: Math.random() * 300,
            easing: 'easeOutExpo',
            complete: function () {
                particle.remove();
            }
        });
    }
}

// Helper: Walking dust
function createWalkingDust(fromPos, toPos) {
    const steps = 10;
    const stepInterval = 200;

    for (let i = 0; i < steps; i++) {
        setTimeout(() => {
            const dust = document.createElement('div');
            dust.textContent = '💨';

            const progress = i / steps;
            const currentPos = fromPos + (toPos - fromPos) * progress;

            // Convert percentage to pixels
            const leftPx = (currentPos / 100) * window.innerWidth;

            dust.style.cssText = `
                position: fixed;
                top: 250px;
                left: ${leftPx}px;
                font-size: 1.2rem;
                pointer-events: none;
                z-index: 8;
                opacity: 0.6;
            `;

            document.body.appendChild(dust);

            anime({
                targets: dust,
                opacity: [0.6, 0],
                scale: [0.8, 1.2],
                translateX: -20,
                duration: 1000,
                easing: 'easeOutQuad',
                complete: function () {
                    dust.remove();
                }
            });
        }, i * stepInterval);
    }
}

// Helper: Floating text
function showFloatingText(text, color, fontSize) {
    const textElement = document.createElement('div');
    textElement.textContent = text;
    textElement.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: ${fontSize};
        font-weight: bold;
        color: ${color};
        text-shadow: 3px 3px 8px rgba(0,0,0,0.6);
        z-index: 1000;
        pointer-events: none;
    `;
    document.body.appendChild(textElement);

    anime({
        targets: textElement,
        opacity: [1, 0],
        scale: [1, 2.5],
        duration: 1200,
        easing: 'easeOutExpo',
        complete: function () {
            textElement.remove();
        }
    });
}

// Button ripple effects
document.addEventListener('click', function (e) {
    const button = e.target.closest('.option-btn, .submit-btn, .continue-btn, .certificate-btn');
    if (!button) return;

    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
    `;

    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);

    anime({
        targets: ripple,
        scale: [0, 4],
        opacity: [0.8, 0],
        duration: 700,
        easing: 'easeOutExpo',
        complete: function () {
            ripple.remove();
        }
    });
}, true);

// Chaos burst on hit
function createChaosBurst() {
    const container = document.body;
    const burstCount = 20;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.4;

    for (let i = 0; i < burstCount; i++) {
        const particle = document.createElement('div');
        const symbols = ['⚡', '💥', '✨', '💫', '🔥', '⭐'];
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 999;
        `;

        container.appendChild(particle);

        anime({
            targets: particle,
            translateX: (Math.random() - 0.5) * 250,
            translateY: (Math.random() - 0.5) * 250,
            rotate: Math.random() * 720,
            opacity: [1, 0],
            scale: [1, 0.3],
            duration: 1200,
            easing: 'easeOutExpo',
            complete: function () {
                particle.remove();
            }
        });
    }
}

// Initialize background on load
document.addEventListener('DOMContentLoaded', function () {
    updateBackground('forest');

    // Spawn chaos particles around enemies
    spawnChaosParticles();
});

// Spawn continuous chaos particles around enemies
function spawnChaosParticles() {
    const chaosContainer = document.getElementById('chaosParticles');
    if (!chaosContainer) {
        setTimeout(spawnChaosParticles, 500);
        return;
    }

    setInterval(() => {
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            const colors = ['#FF0000', '#8B00FF', '#FF4500', '#FFD700', '#DC143C'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];

            particle.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: ${randomColor};
                border-radius: 50%;
                box-shadow: 0 0 15px ${randomColor};
                pointer-events: none;
            `;

            chaosContainer.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const distance = 80 + Math.random() * 40;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance;

            anime({
                targets: particle,
                left: `calc(50% + ${targetX}px)`,
                top: `calc(50% + ${targetY}px)`,
                opacity: [0, 0.8, 0],
                scale: [0, 1.5, 0],
                duration: 2000 + Math.random() * 1000,
                easing: 'easeOutQuad',
                complete: function () {
                    particle.remove();
                }
            });
        }
    }, 300);
}

// Enhanced hit animation with more chaos
window.triggerHitAnimation = function () {
    // Original hit animations
    anime({
        targets: '#enemySprite',
        translateX: [
            { value: -35, duration: 60 },
            { value: 35, duration: 60 },
            { value: -30, duration: 60 },
            { value: 30, duration: 60 },
            { value: 0, duration: 60 }
        ],
        easing: 'easeInOutSine'
    });

    // Flash entire enemy container
    const enemyContainer = document.querySelector('.enemy-container');
    if (enemyContainer) {
        anime({
            targets: enemyContainer,
            filter: [
                { value: 'brightness(2.5) saturate(3)', duration: 100 },
                { value: 'brightness(1) saturate(1)', duration: 100 }
            ],
            loop: 2,
            easing: 'linear'
        });
    }

    // Screen shake
    anime({
        targets: '.game-area',
        translateX: [
            { value: -10, duration: 50 },
            { value: 10, duration: 50 },
            { value: -8, duration: 50 },
            { value: 8, duration: 50 },
            { value: 0, duration: 50 }
        ],
        easing: 'easeInOutSine'
    });

    createDamageNumber();
    createImpactParticles();

    // Extra chaos burst
    createChaosBurst();
};