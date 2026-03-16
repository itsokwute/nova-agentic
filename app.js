document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 14, 31, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 14, 31, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Dynamic Agent Logs
    const logBody = document.getElementById('hero-logs');
    const logMessages = [
        { type: 'info', text: 'Scanning network topology...' },
        { type: 'success', text: 'Vulnerability mitigated at node 42.' },
        { type: 'data', text: 'Processing 14.2TB unstructured data...' },
        { type: 'info', text: 'Re-routing swarm logic for optimal latency.' },
        { type: 'success', text: 'Deployment successful. ROI metric updated.' },
        { type: 'alert', text: 'Detecting anomaly in Sector 7G. Analyzing...' },
        { type: 'success', text: 'Anomaly resolved. Self-healing complete.' },
        { type: 'info', text: 'Calibrating local LLM parameters.' }
    ];

    function getTimestamp() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        return `[${hh}:${mm}:${ss}]`;
    }

    function addLog() {
        const msgList = logMessages[Math.floor(Math.random() * logMessages.length)];
        const div = document.createElement('div');
        div.className = 'log-line';
        div.innerHTML = `<span class="timestamp">${getTimestamp()}</span> <span class="${msgList.type}">${msgList.type.toUpperCase()}</span> ${msgList.text}`;

        if (logBody) {
            logBody.appendChild(div);
            logBody.scrollTop = logBody.scrollHeight;

            // Keep only last 5 logs to avoid DOM bloat
            if (logBody.children.length > 5) {
                logBody.removeChild(logBody.firstChild);
            }
        }
    }

    if (logBody) {
        setInterval(addLog, 2500);
    }

    // 4. Data Stream Animation for CTA
    const streamContainer = document.getElementById('data-stream-container');
    if (streamContainer) {
        setInterval(() => {
            const line = document.createElement('div');
            line.style.position = 'absolute';
            line.style.left = `${Math.random() * 100}%`;
            line.style.top = '-10%';
            line.style.width = '2px';
            line.style.height = `${Math.random() * 50 + 20}px`;
            line.style.background = Math.random() > 0.5 ? 'var(--agent-cyan)' : 'var(--supernova-gold)';
            line.style.opacity = Math.random() * 0.5 + 0.2;
            line.style.boxShadow = `0 0 10px ${line.style.background}`;
            line.style.transition = 'top 2s linear, opacity 2s linear';

            streamContainer.appendChild(line);

            // Trigger reflow
            void line.offsetWidth;

            line.style.top = '110%';
            line.style.opacity = '0';

            setTimeout(() => {
                if (streamContainer.contains(line)) {
                    streamContainer.removeChild(line);
                }
            }, 2000);
        }, 300);
    }

    // 5. Background Particle System
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        function initCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 1.5 + 0.5;
                this.alpha = Math.random() * 0.5 + 0.1;
                this.color = Math.random() > 0.8 ? '#FFB627' : '#00D9FF';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.alpha;
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const count = Math.min(window.innerWidth / 10, 150); // Responsive particle count
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // Draw connections
            ctx.lineWidth = 0.5;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // Connect particles if they are close enough
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = '#00D9FF';
                        ctx.globalAlpha = 0.1 * (1 - dist / 100);
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', () => {
            initCanvas();
            initParticles();
        });

        initCanvas();
        initParticles();
        animate();
    }
});
