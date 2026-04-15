document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');
    const contactForm = document.getElementById('contactForm');
    const skillCards = document.querySelectorAll('.skill-card');
    const stats = document.querySelectorAll('.stat h3');

    if (hamburger && navMenu) {
        const toggleMenu = function () {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            document.body.classList.toggle('menu-open', navMenu.classList.contains('active'));
            hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
        };

        hamburger.addEventListener('click', toggleMenu);
        hamburger.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleMenu();
            }
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const href = link.getAttribute('href');

            if (navMenu && hamburger) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                document.body.classList.remove('menu-open');
                hamburger.setAttribute('aria-expanded', 'false');
            }

            if (!href || !href.startsWith('#')) {
                return;
            }

            const targetSection = document.querySelector(href);
            if (!targetSection) {
                return;
            }

            event.preventDefault();
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const offsetTop = targetSection.offsetTop - navbarHeight;

            window.scrollTo({
                top: Math.max(offsetTop, 0),
                behavior: 'smooth'
            });
        });
    });

    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(function (section) {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            const activeLink = document.querySelector('.nav-link[href="#' + sectionId + '"]');

            if (!activeLink) {
                return;
            }

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                activeLink.classList.add('active');
            } else {
                activeLink.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(8, 21, 37, 0.92)';
                navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.18)';
            } else {
                navbar.style.background = 'rgba(8, 21, 37, 0.82)';
                navbar.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.14)';
            }
        });
    }

    if ('IntersectionObserver' in window) {
        const skillObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                const progressBar = entry.target.querySelector('.progress-bar');
                if (progressBar) {
                    const targetWidth = progressBar.style.width || '0%';
                    progressBar.style.width = '0%';

                    setTimeout(function () {
                        progressBar.style.width = targetWidth;
                    }, 150);
                }

                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px 0px -50px 0px'
        });

        skillCards.forEach(function (card) {
            skillObserver.observe(card);
        });

        const statsObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                const statNumber = entry.target;
                const target = parseInt(statNumber.textContent, 10);

                if (!Number.isNaN(target)) {
                    animateNumber(statNumber, 0, target, 2000);
                }

                observer.unobserve(statNumber);
            });
        }, { threshold: 0.5 });

        stats.forEach(function (stat) {
            statsObserver.observe(stat);
        });
    }

    function animateNumber(element, start, end, duration) {
        const startTime = performance.now();

        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * progress);

            element.textContent = current + '+';

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        }

        requestAnimationFrame(updateNumber);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const params = {
                to_email: 'itznanakay@gmail.com',
                from_name: document.getElementById('name').value.trim(),
                from_email: document.getElementById('email').value.trim(),
                subject: document.getElementById('subject').value.trim(),
                message: document.getElementById('message').value.trim()
            };

            const mailtoUrl = 'mailto:itznanakay@gmail.com?subject='
                + encodeURIComponent(params.subject)
                + '&body='
                + encodeURIComponent(
                    'Name: ' + params.from_name + '\n'
                    + 'Email: ' + params.from_email + '\n\n'
                    + params.message
                );

            window.location.href = mailtoUrl;
        });
    }

    window.addEventListener('load', function () {
        document.body.classList.add('loaded');
    });
});
