// wwwroot/js/battleAnimations.js
// Updated with character walking animations

// Make sure to include anime.js in your _Host.cshtml or index.html:
// <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>

window.triggerHitAnimation = function () {
    // Shake enemy sprite
    anime({
        targets: '#enemySprite',
        translateX: [
            { value: -30, duration: 50 },
            { value: 30, duration: 50 },
            { value: -30, duration: 50 },
            { value: 30, duration: 50 },
            { value: 0, duration: 50 }
        ],
        easing: 'easeInOutSine'
    });

    // Flash red effect
    anime({
        targets: '#enemySprite .enemy-image',
        color: [
            { value: '#ff0000', duration: 100 },
            { value: '#000000', duration: 100 }
        ],
        loop: 2,
        easing: 'linear'
    });

    // Damage number popup
    createDamageNumber();
};

window.triggerMissAnimation = function () {
    // Dodge animation
    anime({
        targets: '#enemySprite',
        translateY: [
            { value: -50, duration: 200, easing: 'easeOutQuad' },
            { value: 0, duration: 200, easing: 'easeInQuad' }
        ]
    });

    // Show "MISS" text
    const missText = document.createElement('div');
    missText.textContent = 'MISS!';
    missText.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 4rem;
        font-weight: bold;
        color: #ff6b6b;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        z-index: 1000;
        pointer-events: none;
    `;
    document.body.appendChild(missText);

    anime({
        targets: missText,
        opacity: [1, 0],
        scale: [1, 2],
        duration: 1000,
        easing: 'easeOutExpo',
        complete: function () {
            missText.remove();
        }
    });
};

window.triggerDefeatAnimation = function () {
    // Enemy defeat - spin and fade out
    anime({
        targets: '#enemySprite',
        rotate: '1turn',
        scale: [1, 0],
        opacity: [1, 0],
        duration: 1000,
        easing: 'easeInQuad'
    });

    // Victory particles
    createVictoryParticles();
};

window.updateHealthBar = function (healthPercent) {
    anime({
        targets: '#enemyHealthBar',
        width: healthPercent + '%',
        duration: 500,
        easing: 'easeInOutQuad'
    });

    // Pulse effect when health is low
    if (healthPercent < 30) {
        anime({
            targets: '#enemyHealthBar',
            backgroundColor: [
                { value: '#ff0000' },
                { value: '#ff6b6b' }
            ],
            duration: 500,
            loop: true,
            direction: 'alternate',
            easing: 'easeInOutSine'
        });
    }
};

// NEW: Character walking animation
window.animateCharacterWalk = function (fromPosition, toPosition) {
    const container = document.getElementById('characterContainer');
    if (!container) return;

    // Smooth walk animation
    anime({
        targets: container,
        left: toPosition + '%',
        duration: 2000,
        easing: 'easeInOutQuad'
    });

    // Add footstep particles
    createFootsteps(fromPosition, toPosition);
};

function createFootsteps(fromPos, toPos) {
    const steps = 8;
    const stepInterval = 250; // milliseconds between steps

    for (let i = 0; i < steps; i++) {
        setTimeout(() => {
            const footstep = document.createElement('div');
            footstep.textContent = '👣';

            const progress = i / steps;
            const currentPos = fromPos + (toPos - fromPos) * progress;

            footstep.style.cssText = `
                position: fixed;
                top: 160px;
                left: ${currentPos}%;
                font-size: 1.5rem;
                pointer-events: none;
                z-index: 5;
                opacity: 0.7;
            `;

            document.body.appendChild(footstep);

            anime({
                targets: footstep,
                opacity: [0.7, 0],
                scale: [1, 0.5],
                duration: 1000,
                easing: 'easeOutQuad',
                complete: function () {
                    footstep.remove();
                }
            });
        }, i * stepInterval);
    }
}

function createDamageNumber() {
    const damageText = document.createElement('div');
    const damage = Math.floor(Math.random() * 20) + 10;
    damageText.textContent = `-${damage}`;
    damageText.style.cssText = `
        position: fixed;
        top: 30%;
        left: 50%;
        transform: translateX(-50%);
        font-size: 3rem;
        font-weight: bold;
        color: #fff;
        text-shadow: 2px 2px 8px rgba(255, 107, 107, 0.8);
        z-index: 1000;
        pointer-events: none;
    `;
    document.body.appendChild(damageText);

    anime({
        targets: damageText,
        translateY: -100,
        opacity: [1, 0],
        duration: 1500,
        easing: 'easeOutQuad',
        complete: function () {
            damageText.remove();
        }
    });
}

function createVictoryParticles() {
    const container = document.body;
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.textContent = ['⭐', '✨', '💫', '🎉', '🏆'][Math.floor(Math.random() * 5)];
        particle.style.cssText = `
            position: fixed;
            font-size: 2rem;
            pointer-events: none;
            z-index: 999;
        `;

        particle.style.left = (window.innerWidth / 2 - 50 + Math.random() * 100) + 'px';
        particle.style.top = (window.innerHeight / 2 - 50 + Math.random() * 100) + 'px';

        container.appendChild(particle);

        anime({
            targets: particle,
            translateX: (Math.random() - 0.5) * 400,
            translateY: (Math.random() - 0.5) * 400,
            rotate: Math.random() * 720,
            opacity: [1, 0],
            duration: 2000,
            delay: Math.random() * 200,
            easing: 'easeOutExpo',
            complete: function () {
                particle.remove();
            }
        });
    }
}

// Stage node completion animation
window.animateStageComplete = function (stageNumber) {
    const node = document.querySelector(`.stage-node:nth-child(${stageNumber + 1})`);
    if (!node) return;

    anime({
        targets: node,
        scale: [1, 1.2, 1],
        duration: 600,
        easing: 'easeInOutQuad'
    });

    // Confetti burst at the node
    createConfettiBurst(node);
};

function createConfettiBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = '🎊';
        confetti.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 1000;
        `;

        document.body.appendChild(confetti);

        anime({
            targets: confetti,
            translateX: (Math.random() - 0.5) * 200,
            translateY: (Math.random() - 0.5) * 200,
            rotate: Math.random() * 720,
            opacity: [1, 0],
            duration: 1500,
            delay: Math.random() * 100,
            easing: 'easeOutExpo',
            complete: function () {
                confetti.remove();
            }
        });
    }
}

// Feedback message animation
window.animateFeedback = function () {
    anime({
        targets: '#feedbackMessage',
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutElastic(1, .8)'
    });
};

// Button click effects
document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.option-btn, .submit-btn, .continue-btn, .certificate-btn');

    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            anime({
                targets: ripple,
                scale: [0, 4],
                opacity: [1, 0],
                duration: 600,
                easing: 'easeOutExpo',
                complete: function () {
                    ripple.remove();
                }
            });
        });
    });
});