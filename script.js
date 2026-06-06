document.addEventListener('DOMContentLoaded', () => {
    initRainEffect();
    initHeaderScroll();
    initSmoothScroll();
    initSectCards();
    initSkillCards();
    initScrollAnimations();
    initEnterButton();
});

function initRainEffect() {
    const canvas = document.getElementById('rain-canvas');
    const ctx = canvas.getContext('2d');
    let drops = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Drop {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * -100;
            this.length = Math.random() * 20 + 10;
            this.speed = Math.random() * 4 + 2;
            this.opacity = Math.random() * 0.3 + 0.1;
        }

        update() {
            this.y += this.speed;
            if (this.y > canvas.height) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x, this.y + this.length);
            ctx.strokeStyle = `rgba(200, 200, 200, ${this.opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    for (let i = 0; i < 80; i++) {
        drops.push(new Drop());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drops.forEach(drop => {
            drop.update();
            drop.draw();
        });
        animationId = requestAnimationFrame(animate);
    }

    animate();
}

function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initSectCards() {
    const sectData = {
        shaolin: {
            title: '少林寺',
            content: '少林寺位于河南嵩山，始建于北魏太和十九年（公元495年）。少林武术是中国武术最具代表性的门派之一，有「天下武功出少林」之美誉。\n\n少林七十二绝技名震天下，包括金刚拳、罗汉拳、般若掌、拈花指等。寺内僧人每日习武不辍，以禅入武，以武修禅。\n\n方丈大师武功深不可测，一苇渡江、达摩八法更是传世绝学。'
        },
        wudang: {
            title: '武当派',
            content: '武当派由张三丰祖师于元末创立，位于湖北武当山。武当功夫以道家思想为根基，讲究以柔克刚、后发制人。\n\n太极剑法、太极拳法、梯云纵、真武七截阵均为武当绝学。张三丰融合道家养生之术，创出以柔制刚的内家功夫，开武林一代先河。\n\n武当弟子行走江湖，扶危济困，以侠义为先。'
        },
        emei: {
            title: '峨眉派',
            content: '峨眉派位于四川峨眉山，由郭襄女侠于少林觉远大师圆寂后创立。峨眉功夫兼具刚柔，剑法飘逸灵动。\n\n灭绝师太手持倚天剑，武功高强，一剑曾令群雄侧目。峨眉九阳功、回风拂柳剑、灭剑绝式均为镇派绝学。\n\n峨眉弟子多为女侠，然武功丝毫不让须眉，巾帼不让须眉。'
        },
        gaibang: {
            title: '丐帮',
            content: '丐帮号称天下第一大帮，帮众遍布天下，消息灵通无比。丐帮绝学降龙十八掌为武林至刚至猛的掌法，威力无穷。\n\n打狗棒法变化万千，轻灵飘逸，非帮主不传。历代丐帮帮主如洪七公、黄蓉、乔峰均为一代大侠。\n\n丐帮弟子虽出身草莽，却最重侠义，行侠仗义、除强扶弱乃是丐帮本色。'
        }
    };

    document.querySelectorAll('.sect-card').forEach(card => {
        card.addEventListener('click', () => {
            const sect = card.dataset.sect;
            const data = sectData[sect];
            if (data) {
                showModal(data.title, data.content);
            }
        });
    });
}

function showModal(title, content) {
    const modal = document.getElementById('modal-sect');
    const body = modal.querySelector('.modal-body');
    body.innerHTML = `
        <h2>${title}</h2>
        ${content.split('\n').map(p => p ? `<p>${p}</p>` : '').join('')}
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function initSkillCards() {
    const cards = document.querySelectorAll('.skill-card');
    let activeIndex = 0;

    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            activeIndex = index;
        });
    });

    document.querySelectorAll('.skill-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const dir = btn.dataset.dir;
            cards[activeIndex].classList.remove('active');
            if (dir === 'next') {
                activeIndex = (activeIndex + 1) % cards.length;
            } else {
                activeIndex = (activeIndex - 1 + cards.length) % cards.length;
            }
            cards[activeIndex].classList.add('active');
            cards[activeIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.sect-card, .weapon-item, .skill-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(el);
    });

    document.querySelectorAll('.power-fill').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        const barObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.width = width;
                    }, 300);
                }
            });
        }, { threshold: 0.5 });
        barObserver.observe(bar);
    });
}

function initEnterButton() {
    const btn = document.getElementById('btn-enter');
    if (btn) {
        btn.addEventListener('click', () => {
            document.getElementById('sects').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    const modal = document.getElementById('modal-sect');
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}
