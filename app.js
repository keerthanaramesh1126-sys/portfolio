document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. STICKY NAV & ACTIVE LINK OBSERVER
       ========================================== */
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveLink();
    };

    const highlightActiveLink = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset for sticky header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on load


    /* ==========================================
       2. MOBILE DRAWER NAVIGATION
       ========================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const drawerOverlay = document.getElementById('mobile-drawer-overlay');

    const toggleMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        navToggle.classList.toggle('open');
        drawerOverlay.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', isOpen);
    };

    const closeMenu = () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
        drawerOverlay.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', toggleMenu);
    drawerOverlay.addEventListener('click', closeMenu);

    // Close mobile menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    /* ==========================================
       3. PORTFOLIO FILTERING
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                }
            });
        });
    });


    /* ==========================================
       4. LIGHTBOX GALLERY
       ========================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let activeImagesList = [];
    let currentImageIndex = 0;

    // Open Lightbox
    const openLightbox = (item) => {
        // Find all currently visible images in the gallery
        const visibleItems = Array.from(portfolioItems).filter(item => item.classList.contains('show'));
        activeImagesList = visibleItems.map(item => {
            const img = item.querySelector('img');
            const title = item.querySelector('.portfolio-hover-title')?.textContent || '';
            const cat = item.querySelector('.portfolio-hover-cat')?.textContent || '';
            return {
                src: img.getAttribute('src'),
                alt: img.getAttribute('alt'),
                caption: `${title} - <small>${cat}</small>`
            };
        });

        // Find index of clicked item in the active visible list
        const clickedImgSrc = item.querySelector('img').getAttribute('src');
        currentImageIndex = activeImagesList.findIndex(imgObj => imgObj.src === clickedImgSrc);

        updateLightboxContent();
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Stop page scroll
    };

    const updateLightboxContent = () => {
        if (activeImagesList.length === 0) return;
        const currentData = activeImagesList[currentImageIndex];
        lightboxImg.setAttribute('src', currentData.src);
        lightboxImg.setAttribute('alt', currentData.alt);
        lightboxCaption.innerHTML = currentData.caption;
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Enable page scroll
    };

    const showNextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % activeImagesList.length;
        updateLightboxContent();
    };

    const showPrevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + activeImagesList.length) % activeImagesList.length;
        updateLightboxContent();
    };

    // Attach click events to portfolio containers
    portfolioItems.forEach(item => {
        const container = item.querySelector('.portfolio-img-container');
        container.addEventListener('click', () => openLightbox(item));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Keyboard controls for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
    });


    /* ==========================================
       5. TESTIMONIALS SLIDER
       ========================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetSlideTimer();
        });
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetSlideTimer();
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'), 10);
            showSlide(index);
            resetSlideTimer();
        });
    });

    const startSlideTimer = () => {
        slideInterval = setInterval(nextSlide, 6000); // Change slides every 6s
    };

    const resetSlideTimer = () => {
        clearInterval(slideInterval);
        startSlideTimer();
    };

    startSlideTimer();


    /* ==========================================
       6. FAQ ACCORDION
       ========================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(questionButton => {
        questionButton.addEventListener('click', () => {
            const faqItem = questionButton.parentElement;
            const isActive = faqItem.classList.contains('active');
            const answer = questionButton.nextElementSibling;

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle clicked item
            if (!isActive) {
                faqItem.classList.add('active');
                questionButton.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });


    /* ==========================================
       7. SCROLL INTERSECTION OBSERVER
       ========================================== */
    const scrollRevealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .fade-in-up');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once it is revealed, we can stop observing it
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12, // element is 12% visible
        rootMargin: '0px 0px -50px 0px' // Offset triggers slightly before viewport bottom
    });

    scrollRevealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==========================================
       8. CONTACT & NEWSLETTER FORM VALIDATION
       ========================================== */
    
    // Contact Form
    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            const requiredGroups = contactForm.querySelectorAll('.form-group:has([required])');
            requiredGroups.forEach(group => {
                const input = group.querySelector('input, textarea, select');
                if (!input.value.trim()) {
                    group.classList.add('invalid');
                    isFormValid = false;
                } else if (input.type === 'email' && !validateEmail(input.value)) {
                    group.classList.add('invalid');
                    isFormValid = false;
                } else {
                    group.classList.remove('invalid');
                }
            });

            if (isFormValid) {
                contactStatus.className = 'form-status success';
                contactStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully. We will connect with you within 24 hours.';
                contactForm.reset();
                setTimeout(() => { contactStatus.style.display = 'none'; }, 6000);
            } else {
                contactStatus.className = 'form-status error';
                contactStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please fill in all required fields correctly.';
            }
        });

        // Live input check removal
        contactForm.querySelectorAll('input, textarea, select').forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                if (input.value.trim()) {
                    if (input.type === 'email') {
                        if (validateEmail(input.value)) {
                            group.classList.remove('invalid');
                        }
                    } else {
                        group.classList.remove('invalid');
                    }
                }
            });
        });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterStatus = document.getElementById('newsletter-status');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('newsletter-email');
            
            if (!input.value.trim() || !validateEmail(input.value)) {
                newsletterForm.classList.add('invalid');
                newsletterStatus.style.display = 'none';
            } else {
                newsletterForm.classList.remove('invalid');
                newsletterStatus.className = 'form-status success';
                newsletterStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Subscribed successfully!';
                newsletterStatus.style.display = 'block';
                newsletterForm.reset();
                setTimeout(() => { newsletterStatus.style.display = 'none'; }, 5000);
            }
        });

        document.getElementById('newsletter-email').addEventListener('input', () => {
            newsletterForm.classList.remove('invalid');
        });
    }

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

});
