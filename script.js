/* ============================================
   ROMANTIC BIRTHDAY WEBSITE - JAVASCRIPT
   ============================================ */

// ============================================
// LANDING PAGE - Floating Hearts Animation
// ============================================

function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    
    // Only create hearts if container exists (landing and final pages)
    if (!heartsContainer) return;
    
    // Create multiple hearts with random positions and delays
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤️';
            
            // Random horizontal position
            heart.style.left = Math.random() * 100 + '%';
            
            // Random animation duration (10-20 seconds)
            const duration = 10 + Math.random() * 10;
            heart.style.animationDuration = duration + 's';
            
            // Random delay
            heart.style.animationDelay = Math.random() * 5 + 's';
            
            heartsContainer.appendChild(heart);
            
            // Remove heart after animation completes
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, duration * 1000);
        }, i * 500);
    }
    
    // Continuously create new hearts
    setInterval(() => {
        if (heartsContainer.children.length < 20) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            const duration = 10 + Math.random() * 10;
            heart.style.animationDuration = duration + 's';
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, duration * 1000);
        }
    }, 2000);
}

// ============================================
// COMPLIMENTS PAGE - Cards show heart icon, click to reveal compliment text
// ============================================

function createComplimentCards() {
    const container = document.getElementById('complimentsContainer');
    if (!container) return;
    
    const compliments = [
        "Your smile could light up the darkest night ✨",
        "You have the most beautiful heart I've ever known 💖",
        "Every moment with you feels like a dream come true 🌙",
        "Your kindness touches everyone around you 🌸",
        "You make the world a more beautiful place just by being in it 🌺",
        "Your laughter is my favorite sound in the universe 🎵"
    ];
    
    // Create cards - each shows heart icon, text hidden until click
    compliments.forEach((compliment, index) => {
        const card = document.createElement('div');
        card.className = 'compliment-card';
        card.innerHTML = `
            <span class="card-heart-icon">❤️</span>
            <p class="card-compliment-text">${compliment}</p>
        `;
        card.style.animationDelay = (index * 0.15) + 's';
        
        // On click: hide heart, show compliment text with slide animation
        card.addEventListener('click', function() {
            if (card.classList.contains('revealed')) return;
            card.classList.add('revealed');
        });
        
        container.appendChild(card);
    });
}

// ============================================
// MESSAGE PAGE - Letter by letter typing animation
// ============================================

function initMessagePage() {
    const typedText = document.getElementById('typedText');
    const typingCursor = document.getElementById('typingCursor');
    
    if (!typedText || !typingCursor) return;
    
    const fullMessage = "On this special day, I want you to know how incredibly blessed I am to have you in my life. Your smile lights up my world, your laughter is my favorite melody, and your presence makes every moment magical.\n\nYou deserve all the happiness, love, and beautiful moments that life has to offer. May this new year of your life be filled with endless joy, amazing adventures, and dreams coming true.\n\nThank you for being the wonderful person you are. Happy Birthday, my love! 🎂💕";
    
    let index = 0;
    const typingSpeed = 35;
    const delayAfterNewline = 400;
    
    function typeChar() {
        if (index < fullMessage.length) {
            const char = fullMessage.charAt(index);
            if (char === '\n') {
                typedText.textContent += '\n';
                index++;
                setTimeout(typeChar, delayAfterNewline);
            } else {
                typedText.textContent += char;
                index++;
                setTimeout(typeChar, typingSpeed);
            }
        } else {
            typingCursor.style.display = 'none';
        }
    }
    
    // Start typing after a brief delay
    setTimeout(typeChar, 500);
}

// ============================================
// FINAL PAGE - Confetti Animation
// ============================================

function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    
    // Only create confetti if container exists
    if (!confettiContainer) return;
    
    // Create confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Random horizontal position
        confetti.style.left = Math.random() * 100 + '%';
        
        // Random animation duration (3-7 seconds)
        const duration = 3 + Math.random() * 4;
        confetti.style.animationDuration = duration + 's';
        
        // Random delay
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        // Random size
        const size = 8 + Math.random() * 8;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        confettiContainer.appendChild(confetti);
    }
    
    // Continuously create new confetti
    setInterval(() => {
        if (confettiContainer.children.length < 50) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            const duration = 3 + Math.random() * 4;
            confetti.style.animationDuration = duration + 's';
            const size = 8 + Math.random() * 8;
            confetti.style.width = size + 'px';
            confetti.style.height = size + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, duration * 1000);
        }
    }, 1000);
}

// ============================================
// FINAL PAGE - Music Toggle Function
// ============================================

let isMusicPlaying = false;

function toggleMusic() {
    const audio = document.getElementById('backgroundMusic');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');
    
    if (!audio) return;
    
    if (isMusicPlaying) {
        // Pause music
        audio.pause();
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Play Music';
        isMusicPlaying = false;
    } else {
        // Play music - check audio.src OR source element
        const hasSource = audio.src || (audio.querySelector('source') && audio.querySelector('source').src);
        if (hasSource) {
            audio.play().catch(error => {
                console.log('Music playback failed:', error);
                alert('Music could not play. Try adding a local music.mp3 file to your project folder.');
            });
            musicIcon.textContent = '🔊';
            musicText.textContent = 'Pause Music';
            isMusicPlaying = true;
        } else {
            alert('No music file found. Add a <source src="music.mp3"> in final.html or place music.mp3 in the project folder.');
        }
    }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

// Initialize based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Landing page - create floating hearts
    if (currentPage === 'index.html' || currentPage === '') {
        createFloatingHearts();
    }
    
    // Compliments page - create compliment cards
    if (currentPage === 'compliments.html') {
        createComplimentCards();
    }
    
    // Message page - initialize message animation
    if (currentPage === 'message.html') {
        initMessagePage();
    }
    
    // Final page - create confetti and floating hearts
    if (currentPage === 'final.html') {
        createConfetti();
        createFloatingHearts();
    }
});

// ============================================
// SMOOTH PAGE TRANSITIONS
// ============================================

// Add fade-out effect when navigating
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a, button[onclick*="location"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add fade-out animation to body
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
        });
    });
});

// Fade-in on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

