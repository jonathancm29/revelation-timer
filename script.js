// ===== Configuration =====
// Set your target date and time here (Year, Month (0-11), Day, Hour, Minute, Second)
// DEMO: Set to 30 seconds from now for testing - Change this to your desired date!
const now = new Date();
//const TARGET_DATE = new Date(now.getTime() + 3000); // 30 seconds from now
const TARGET_DATE = new Date(2025, 11, 5, 22, 0, 0);

// Image URL to reveal (you can change this to any image URL)
const IMAGE_URL = 'qr.png';

// ===== DOM Elements =====
const countdownSection = document.getElementById('countdown-section');
const revealSection = document.getElementById('reveal-section');
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const progressFill = document.getElementById('progress-fill');
const revealedImage = document.getElementById('revealed-image');

// ===== Utility Functions =====
function padZero(num) {
    return num.toString().padStart(2, '0');
}

function animateValue(element, newValue) {
    const currentValue = element.textContent;
    if (currentValue !== newValue) {
        element.style.animation = 'none';
        setTimeout(() => {
            element.textContent = newValue;
            element.style.animation = 'numberFlip 0.6s ease';
        }, 10);
    }
}

function calculateProgress(startDate, targetDate, currentDate) {
    const totalDuration = targetDate - startDate;
    const elapsed = currentDate - startDate;
    const progress = Math.min((elapsed / totalDuration) * 100, 100);
    return Math.max(progress, 0);
}

// ===== Countdown Logic =====
function updateCountdown() {
    const now = new Date();
    const difference = TARGET_DATE - now;

    // Check if the target date has been reached
    if (difference <= 0) {
        showReveal();
        return;
    }

    // Calculate time units
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Update display with animation
    animateValue(daysElement, padZero(days));
    animateValue(hoursElement, padZero(hours));
    animateValue(minutesElement, padZero(minutes));
    animateValue(secondsElement, padZero(seconds));

    // Update progress bar
    const startDate = new Date(); // You can set a specific start date if needed
    startDate.setDate(startDate.getDate() - 30); // Example: 30 days before target
    const progress = calculateProgress(startDate, TARGET_DATE, now);
    progressFill.style.width = `${progress}%`;
}

// ===== Reveal Logic =====
function showReveal() {
    // Hide countdown section
    countdownSection.style.animation = 'fadeOut 0.5s ease';
    setTimeout(() => {
        countdownSection.classList.add('hidden');

        // Show reveal section
        revealedImage.src = IMAGE_URL;
        revealSection.classList.remove('hidden');

        // Add confetti effect
        createConfetti();
    }, 500);
}

// ===== Confetti Effect =====
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';

            document.body.appendChild(confetti);

            const duration = Math.random() * 3 + 2;
            const xMovement = (Math.random() - 0.5) * 200;

            confetti.animate([
                { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(100vh) translateX(${xMovement}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => confetti.remove();
        }, i * 30);
    }
}

// ===== Fade Out Animation =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.9); }
    }
    .hidden {
        display: none !important;
    }
`;
document.head.appendChild(style);

// ===== Initialize =====
function init() {
    // Check if we should show reveal immediately
    const now = new Date();
    if (now >= TARGET_DATE) {
        showReveal();
    } else {
        // Start countdown
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
}

// Start the application
init();

// ===== Console Info =====
console.log('%c🎉 Countdown Timer Initialized!', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log(`%cTarget Date: ${TARGET_DATE.toLocaleString()}`, 'color: #764ba2; font-size: 14px;');
console.log('%cTo change the target date, edit the TARGET_DATE variable in script.js', 'color: #4facfe; font-size: 12px;');
