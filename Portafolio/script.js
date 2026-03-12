document.addEventListener('DOMContentLoaded', () => {
    // --- UI Elements ---
    const userName = document.getElementById('user-name');
    const userGrade = document.getElementById('user-grade');
    const photoTrigger = document.getElementById('photo-trigger');
    const photoUpload = document.getElementById('photo-upload');
    const profileImg = document.getElementById('profile-img');

    // Fibonacci Elements
    const fibInput = document.getElementById('fib-input');
    const fibGenerate = document.getElementById('fib-generate');
    const fibResult = document.getElementById('fib-result');
    const toggleCode = document.getElementById('toggle-code');
    const codeBlock = document.getElementById('code-block');

    // --- Initializations ---
    loadProfile();
    initParticles();
    initCardGlow();

    // --- Fibonacci Interactivity ---
    fibGenerate.addEventListener('click', () => {
        const n = parseInt(fibInput.value);
        if (isNaN(n) || n < 1) {
            fibResult.innerText = "Please enter a positive number.";
            return;
        }

        const sequence = generateFibonacci(n);
        fibResult.innerText = sequence.join(', ');

        // Add minimal animation to result
        fibResult.style.opacity = 0;
        setTimeout(() => {
            fibResult.style.transition = 'opacity 0.5s ease';
            fibResult.style.opacity = 1;
        }, 50);
    });

    toggleCode.addEventListener('click', () => {
        const isHidden = codeBlock.classList.toggle('hidden');
        toggleCode.textContent = isHidden ? 'View Source Code' : 'Hide Source Code';
    });

    function generateFibonacci(n) {
        if (n === 1) return [0];
        let res = [0, 1];
        while (res.length < n) {
            res.push(res[res.length - 1] + res[res.length - 2]);
        }
        return res.slice(0, n);
    }

    // --- Profile Management ---
    // Save on input for immediate feedback
    userName.addEventListener('input', saveProfile);
    userGrade.addEventListener('input', saveProfile);
    userName.addEventListener('blur', saveProfile);
    userGrade.addEventListener('blur', saveProfile);

    photoTrigger.addEventListener('click', () => photoUpload.click());

    photoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file size (localStorage has limits ~5MB)
            if (file.size > 2 * 1024 * 1024) {
                alert("Image is too large. Please select a photo under 2MB.");
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                const base64 = event.target.result;
                profileImg.src = base64;
                saveProfile();
            };
            reader.readAsDataURL(file);
        }
    });

    function saveProfile() {
        try {
            const profileData = {
                name: userName.innerText,
                grade: userGrade.innerText,
                photo: profileImg.src
            };
            localStorage.setItem('mariana_portfolio_data', JSON.stringify(profileData));
        } catch (e) {
            console.error("Error saving to localStorage:", e);
            if (e.name === 'QuotaExceededError') {
                alert("Storage full! Try a smaller profile photo.");
            }
        }
    }

    function loadProfile() {
        try {
            const saved = localStorage.getItem('mariana_portfolio_data');
            if (saved) {
                const data = JSON.parse(saved);
                if (data.name) userName.innerText = data.name;
                if (data.grade) userGrade.innerText = data.grade;
                if (data.photo) profileImg.src = data.photo;
                console.log("Profile loaded from local storage.");
            }
        } catch (e) {
            console.error("Error loading profile:", e);
        }
    }

    // --- Card Glow Effect ---
    function initCardGlow() {
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                card.style.setProperty('--x', `${x}%`);
                card.style.setProperty('--y', `${y}%`);
            });
        });
    }

    // --- Particle Background ---
    function initParticles() {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let particles = [];

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.opacity = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas.width) this.x = 0;
                else if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                else if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.fillStyle = `rgba(122, 158, 112, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < 50; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }

        createParticles();
        animate();
    }
});
