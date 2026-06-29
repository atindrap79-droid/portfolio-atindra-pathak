/**
 * Arthur Pendelton Portfolio - Interactive JavaScript
 * Includes: Theme Toggle, Mobile Menu, Active Scroll Highlighting, 
 *           Scroll Indicator, Back-to-Top Button, and Form Validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. DOM Elements Discovery
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollIndicator = document.getElementById('scroll-indicator');
    const backToTopBtn = document.getElementById('back-to-top');
    const contactForm = document.getElementById('contact-form');
    const sections = document.querySelectorAll('section');
    
    // ==========================================================================
    // 2. Light / Dark Theme Management
    // ==========================================================================
    // Check local storage or system preference on load
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        localStorage.setItem('theme', currentTheme);
    });

    // ==========================================================================
    // 3. Mobile Navigation Menu Drawer
    // ==========================================================================
    const toggleMobileMenu = () => {
        const isOpen = mainNav.classList.toggle('open');
        mobileMenuToggle.classList.toggle('active');
        mobileMenuToggle.setAttribute('aria-expanded', isOpen);
        
        // Prevent body scroll when menu is open
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });

    // Close menu when resizing screen past mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mainNav.classList.contains('open')) {
            mainNav.classList.remove('open');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });

    // ==========================================================================
    // 4. Scroll Spy (Active link highlighting)
    // ==========================================================================
    const highlightActiveNav = () => {
        const scrollPosition = window.scrollY + 120; // offset for nav header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Special case: at the very top of the page, highlight nothing or first element
        if (window.scrollY < 100) {
            navLinks.forEach(link => link.classList.remove('active'));
            // Optionally highlight 'About' if close to hero
        }
    };

    // ==========================================================================
    // 5. Progress Indicator & Back-to-Top Button Visibility
    // ==========================================================================
    const handleScrollEvents = () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        // Update top scroll progress bar
        if (height > 0) {
            const scrolled = (winScroll / height) * 100;
            scrollIndicator.style.width = scrolled + '%';
        } else {
            scrollIndicator.style.width = '0%';
        }

        // Show/hide Back-to-Top button
        if (winScroll > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        // Trigger active nav highlighting
        highlightActiveNav();
    };

    window.addEventListener('scroll', handleScrollEvents);
    
    // Back-to-top action
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================================================
    // 6. Contact Form Validation and Submission
    // ==========================================================================
    if (contactForm) {
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');
        const formFeedback = document.getElementById('form-feedback');
        const submitBtn = contactForm.querySelector('.submit-btn');
        const submitBtnText = submitBtn.querySelector('span');

        const validateEmail = (email) => {
            const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            return re.test(String(email).toLowerCase());
        };

        const validateField = (input, condition) => {
            if (condition) {
                input.classList.remove('invalid');
                return true;
            } else {
                input.classList.add('invalid');
                return false;
            }
        };

        // Reset invalid styles on user input
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('invalid');
                formFeedback.style.display = 'none';
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Perform validation checks
            const isNameValid = validateField(nameInput, nameInput.value.trim() !== '');
            const isEmailValid = validateField(emailInput, validateEmail(emailInput.value.trim()));
            const isSubjectValid = validateField(subjectInput, subjectInput.value.trim() !== '');
            const isMessageValid = validateField(messageInput, messageInput.value.trim() !== '');

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Change UI state to submitting
                submitBtn.disabled = true;
                const originalText = submitBtnText.textContent;
                submitBtnText.textContent = 'Transmitting Message...';
                formFeedback.style.display = 'none';

                // Simulate formal SMTP submission delay
                setTimeout(() => {
                    // Success state
                    formFeedback.className = 'form-feedback success';
                    formFeedback.textContent = 'Message transmitted successfully. Thank you, I will contact you shortly.';
                    formFeedback.style.display = 'block';

                    // Reset form fields
                    contactForm.reset();
                    
                    // Restore button state
                    submitBtn.disabled = false;
                    submitBtnText.textContent = originalText;
                }, 1500);
            } else {
                // Error state
                formFeedback.className = 'form-feedback error';
                formFeedback.textContent = 'Please correct the invalid fields highlighted above.';
                formFeedback.style.display = 'block';
            }
        });
    }

    // ==========================================================================
    // 7. Live Editor Engine (Edit details visually on the page)
    // ==========================================================================
    const editToggle = document.getElementById('edit-mode-toggle');
    const editorBar = document.getElementById('editor-bar');
    const exportBtn = document.getElementById('editor-export-btn');
    const closeBtn = document.getElementById('editor-close-btn');

    // List of CSS selectors for elements that are text-editable
    const editableSelectors = [
        '.hero-title', '.hero-subtitle', '.hero-tagline', '.badge',
        '.lead', '.about-text p', '.info-value', '.info-label',
        '.skills-card-title', '.skills-card-description', '.skill-tag',
        '.skill-progress-name', '.skill-progress-percentage',
        '.role-title', '.company-name', '.role-duration', '.role-responsibilities li',
        '.education-dates', '.education-degree', '.education-institution', '.education-details',
        '.project-category', '.project-title', '.project-description', '.project-tech span',
        '.cert-title', '.cert-issuer', '.cert-date',
        '.contact-info-title', '.contact-info-text', '.detail-label', '.detail-link', '.copyright'
    ];

    // Toggle Edit Mode active state
    const toggleEditMode = (forceState) => {
        const isActive = document.body.classList.toggle('edit-mode-active', forceState);
        
        // Toggle contenteditable attribute
        editableSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                if (isActive) {
                    el.setAttribute('contenteditable', 'true');
                    el.setAttribute('spellcheck', 'true');
                } else {
                    el.removeAttribute('contenteditable');
                    el.removeAttribute('spellcheck');
                }
            });
        });

        // Toggle visual toggle state
        if (editToggle) {
            if (isActive) {
                editToggle.style.display = 'none';
            } else {
                editToggle.style.display = 'flex';
            }
        }
    };

    if (editToggle && closeBtn) {
        editToggle.addEventListener('click', () => toggleEditMode(true));
        closeBtn.addEventListener('click', () => toggleEditMode(false));
    }

    // Interactive Image Path Changing (Double-click or single-click in Edit Mode)
    const profileImgContainer = document.querySelector('.profile-image-container');
    const profileImg = document.querySelector('.profile-image');
    
    if (profileImgContainer && profileImg) {
        profileImgContainer.addEventListener('click', (e) => {
            if (document.body.classList.contains('edit-mode-active')) {
                e.preventDefault();
                const currentSrc = profileImg.getAttribute('src');
                const newSrc = prompt('Please enter the file path or URL for your headshot image:', currentSrc);
                if (newSrc !== null && newSrc.trim() !== '') {
                    profileImg.setAttribute('src', newSrc.trim());
                }
            }
        });
    }

    // Dynamic detail link updates (e.g. if phone or email text changes, synchronize href)
    document.body.addEventListener('input', (e) => {
        if (!document.body.classList.contains('edit-mode-active')) return;
        
        const target = e.target;
        if (target.classList.contains('detail-link')) {
            const text = target.textContent.trim();
            if (text.includes('@')) {
                target.setAttribute('href', `mailto:${text}`);
            } else if (text.startsWith('+') || /\d{10,}/.test(text.replace(/[^0-9]/g, ''))) {
                target.setAttribute('href', `tel:${text.replace(/[^0-9+]/g, '')}`);
            }
        }

        // Dynamically update visual progress bar width when typing a new percentage
        if (target.classList.contains('skill-progress-percentage')) {
            const text = target.textContent.trim();
            const percentVal = parseInt(text.replace(/[^0-9]/g, ''), 10);
            if (!isNaN(percentVal) && percentVal >= 0 && percentVal <= 100) {
                const container = target.closest('.skill-progress-container');
                if (container) {
                    const progressBar = container.querySelector('.skill-progress-bar');
                    if (progressBar) {
                        progressBar.style.width = percentVal + '%';
                    }
                }
            }
        }
    });

    // Export custom HTML (Clean clone mechanism)
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            // Create a clean clone of the document HTML
            const docClone = document.documentElement.cloneNode(true);
            
            // Remove edit classes and toolbar elements
            const cloneBody = docClone.querySelector('body');
            cloneBody.classList.remove('edit-mode-active');
            
            // Clear contenteditable attributes
            const editableElements = docClone.querySelectorAll('[contenteditable]');
            editableElements.forEach(el => {
                el.removeAttribute('contenteditable');
                el.removeAttribute('spellcheck');
            });

            // Remove editor visual components
            const cloneEditorBar = docClone.querySelector('#editor-bar');
            const cloneEditToggle = docClone.querySelector('#edit-mode-toggle');
            if (cloneEditorBar) cloneEditorBar.remove();
            if (cloneEditToggle) cloneEditToggle.remove();

            // Clear any active states on nav links
            const cloneNavLinks = docClone.querySelectorAll('.nav-link');
            cloneNavLinks.forEach(link => link.classList.remove('active'));

            // Reset scroll progress width
            const cloneScrollInd = docClone.querySelector('#scroll-indicator');
            if (cloneScrollInd) cloneScrollInd.style.width = '0%';

            // Reconstruct the HTML string
            const cleanedHTML = '<!DOCTYPE html>\n' + docClone.outerHTML;

            // Trigger file download
            const blob = new Blob([cleanedHTML], { type: 'text/html;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const downloadLink = document.createElement('a');
            downloadLink.href = url;
            downloadLink.download = 'index.html';
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
            URL.revokeObjectURL(url);
            
            // Exit edit mode visually
            toggleEditMode(false);
            
            alert('Custom index.html template generated and downloaded successfully! You can replace your current index.html file with this one.');
        });
    }
});
