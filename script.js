// Romantic Birthday Wishes Script with Aesthetic Fonts & Baby Pink Theme

document.addEventListener('DOMContentLoaded', function() {
    const birthdayCard = document.getElementById('birthdayCard');
    const celebrationScreen = document.getElementById('celebrationScreen');
    const bigHeartContainer = document.getElementById('bigHeartContainer');
    const photoBtn1 = document.getElementById('photoBtn1');
    const photoBtn2 = document.getElementById('photoBtn2');
    const birthdayMessage = document.getElementById('birthdayMessage');
    const audio = document.getElementById('birthdaySong');
    const heartCanvas = document.getElementById('heartCanvas');

    let photosOpened = [false, false];
    let hearts = [];
    let audioContext = null;
    let audioLoaded = false;
    let celebrationStarted = false;

    // Calculate target date: December 7th of next year (Bangladesh Standard Time GMT+6)
    const now = new Date();
    let targetYear = now.getFullYear();
    let targetDate = new Date(`December 7, ${targetYear} 00:00:00 GMT+0600`);
    if (now > targetDate) {
        targetDate = new Date(`December 7, ${targetYear + 1} 00:00:00 GMT+0600`);
    }

    // Check if audio file exists
    function checkAudioFile() {
        const audioSrc = audio.querySelector('source');
        if (audioSrc && audioSrc.src) {
            // Check if file exists (basic check)
            console.log('Audio source:', audioSrc.src);
            audioLoaded = true;
        } else {
            console.error('No audio source found in audio element');
            audioLoaded = false;
        }
    }

    // "Love Story" Taylor Swift melody synth generator (fallback if no mp3)
    function playLoveStoryTune() {
        // First try to play the MP3 file
        if (audioLoaded) {
            const playPromise = audio.play();
            playPromise.catch(error => {
                console.error('Audio play failed:', error);
                console.log('Falling back to synthesized melody...');
                startSynthMelody();
            });
        } else {
            console.log('No audio file loaded - playing synthesized melody');
            startSynthMelody();
        }
    }

    function startSynthMelody() {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();

            // "Love Story" Taylor Swift melody notes (matching the iconic tune)
            const melody = [
                { note: 293.66, duration: 0.4 }, // D4
                { note: 369.99, duration: 0.4 }, // F#4
                { note: 440.00, duration: 0.4 }, // A4
                { note: 587.33, duration: 0.6 }, // D5
                { note: 554.37, duration: 0.4 }, // C#5
                { note: 440.00, duration: 0.6 }, // A4
                { note: 392.00, duration: 0.4 }, // G4
                { note: 369.99, duration: 0.6 }, // F#4
                { note: 329.63, duration: 0.8 }, // E4
                { note: 293.66, duration: 0.4 }, // D4
                { note: 369.99, duration: 0.4 }, // F#4
                { note: 440.00, duration: 0.4 }, // A4
                { note: 587.33, duration: 0.6 }, // D5
                { note: 554.37, duration: 0.4 }, // C#5
                { note: 440.00, duration: 0.6 }, // A4
                { note: 493.88, duration: 0.6 }, // B4
                { note: 440.00, duration: 0.8 }, // A4
                { note: 392.00, duration: 0.5 }, // G4
                { note: 369.99, duration: 0.5 }, // F#4
                { note: 329.63, duration: 0.9 }, // E4
                { note: 293.66, duration: 1.0 }  // D4
            ];

            let currentTime = audioContext.currentTime + 0.1;

            function playMelody() {
                let delay = 0;
                melody.forEach(item => {
                    const osc = audioContext.createOscillator();
                    const gain = audioContext.createGain();

                    // Soft, romantic piano-like sound
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(item.note, currentTime + delay);

                    gain.gain.setValueAtTime(0.001, currentTime + delay);
                    gain.gain.exponentialRampToValueAtTime(0.25, currentTime + delay + 0.05);
                    gain.gain.exponentialRampToValueAtTime(0.001, currentTime + delay + item.duration - 0.05);

                    osc.connect(gain);
                    gain.connect(audioContext.destination);

                    osc.start(currentTime + delay);
                    osc.stop(currentTime + delay + item.duration);

                    delay += item.duration;
                });

                // Loop the melody
                setTimeout(() => {
                    if (audioContext && audioContext.state !== 'closed') {
                        currentTime = audioContext.currentTime + 0.1;
                        playMelody();
                    }
                }, delay * 1000);
            }

            playMelody();
        } catch (e) {
            console.log('Web Audio API not supported or blocked:', e);
        }
    }

    // Heart canvas animation (floating hearts)
    function initHeartCanvas() {
        const canvas = heartCanvas;
        const ctx = canvas.getContext('2d');

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Draw heart shape
        function drawHeart(x, y, size, hue) {
            ctx.beginPath();
            ctx.moveTo(x, y + size / 2);
            ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 2);
            ctx.bezierCurveTo(x - size / 2, y + size * 1.5, x - size * 0.5, y + size * 2, x, y + size * 2.8);
            ctx.bezierCurveTo(x + size * 0.5, y + size * 2, x + size / 2, y + size * 1.5, x + size / 2, y + size / 2);
            ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 2);
            ctx.fillStyle = `hsla(${hue}, 80%, 60%, 0.3)`;
            ctx.fill();
        }

        function animate() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < hearts.length; i++) {
                const heart = hearts[i];
                heart.y += heart.speed;
                heart.size *= 0.99;
                heart.opacity *= 0.99;

                drawHeart(heart.x, heart.y, heart.size, heart.hue);

                if (heart.opacity < 0.01 || heart.y > canvas.height + 50) {
                    hearts.splice(i, 1);
                    i--;
                }
            }

            requestAnimationFrame(animate);
        }

        animate();

        // Create hearts periodically
        setInterval(() => {
            hearts.push({
                x: Math.random() * canvas.width,
                y: -50,
                size: 20 + Math.random() * 30,
                speed: 1 + Math.random() * 2,
                hue: 330 + Math.random() * 30,
                opacity: 0.7
            });
        }, 300);
    }

    // Open celebration screen
    function openCelebration() {
        if (celebrationStarted) {
            return;
        }

        console.log('Card tapped!');
        birthdayCard.classList.add('hidden');
        celebrationScreen.classList.remove('hidden');
        audio.play().catch(error => {
            console.error('Birthday song could not play:', error);
        });
        startCelebration();
    }

    function startCelebration() {
        if (celebrationStarted) {
            return;
        }

        celebrationStarted = true;
        // Start countdown timer
        updateCountdown();
        setInterval(updateCountdown, 1000);

        // Create big heart formation
        const bigHeart = document.createElement('div');
        bigHeart.className = 'big-heart';
        bigHeartContainer.appendChild(bigHeart);

        // Start heart animation
        setTimeout(() => {
            const heart = document.querySelector('.big-heart');
            if (heart) {
                heart.style.animation = 'heartBeat 1.4s infinite ease-in-out';
            }
        }, 500);
    }

    // Countdown Timer
    function updateCountdown() {
        const currentTime = new Date();
        const diff = targetDate - currentTime;

        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }

    // Photo button click handlers
    function showPhotoInfo(photoNumber) {
        if (!photosOpened[photoNumber - 1]) {
            photosOpened[photoNumber - 1] = true;

            // Create rose petal animations
            createRoseParticles();

            // Show birthday message with elegant animation
            birthdayMessage.classList.remove('hidden');
            birthdayMessage.style.opacity = '0';
            birthdayMessage.style.transform = 'translateY(20px)';
            setTimeout(() => {
                birthdayMessage.style.opacity = '1';
                birthdayMessage.style.transform = 'translateY(0)';
            }, 300);
        }
    }

    // Create floating rose petals
    function createRoseParticles() {
        for (let i = 0; i < 15; i++) {
            createRose();
        }
    }

    function createRose() {
        const rose = document.createElement('div');
        rose.className = 'rose-effect';
        rose.style.position = 'fixed';
        rose.style.width = '25px';
        rose.style.height = '35px';
        rose.style.background = 'radial-gradient(circle at 50% 30%, #ffffff, #d4af37)';
        rose.style.borderRadius = '50% 50% 0 0';
        rose.style.left = Math.random() * window.innerWidth + 'px';
        rose.style.bottom = '0px';
        rose.style.opacity = '0';
        rose.style.zIndex = '9999';
        rose.style.animation = 'floatRose 4s ease-out forwards';
        document.body.appendChild(rose);

        setTimeout(() => rose.remove(), 4000);
    }

    // Event Listeners
    birthdayCard.addEventListener('click', openCelebration);
    birthdayCard.addEventListener('touchend', openCelebration, { passive: true });

    // Photo button click handlers
    if (photoBtn1) {
        photoBtn1.addEventListener('click', () => showPhotoInfo(1));
        photoBtn1.addEventListener('touchstart', () => showPhotoInfo(1));
    }

    if (photoBtn2) {
        photoBtn2.addEventListener('click', () => showPhotoInfo(2));
        photoBtn2.addEventListener('touchstart', () => showPhotoInfo(2));
    }

    // CSS for rose particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatRose {
            0% { transform: translateY(0) scale(0.8); opacity: 0; }
            10% { opacity: 1; }
            100% { transform: translateY(-100vh) scale(1.5); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Initialize heart canvas
    initHeartCanvas();

    // Check audio file existence
    checkAudioFile();

    // Handle audio autoplay issues on mobile
    document.body.addEventListener('click', function() {
        if (audioContext && audioContext.state === 'suspended') {
            audioContext.resume();
        }
    }, { once: true });
});