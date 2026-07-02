/**
 * script.js
 * Main JavaScript logic for HVAC template
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const hamburger = document.querySelector('.hamburger');
            if (mainNav.classList.contains('active')) {
                hamburger.style.backgroundColor = 'transparent';
                hamburger.style.setProperty('--before-transform', 'rotate(45deg) translate(5px, 5px)');
                hamburger.style.setProperty('--after-transform', 'rotate(-45deg) translate(6px, -6px)');
            } else {
                hamburger.style.backgroundColor = 'var(--clr-navy)';
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                document.querySelector('.hamburger').style.backgroundColor = 'var(--clr-navy)';
            });
        });
    }

    // 2. Sticky Header
    const header = document.getElementById('header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 3. Before/After Slider Logic
    const slider = document.querySelector('.ba-slider');
    const sliderBefore = document.querySelector('.ba-image-after'); // We mask the 'after' image to reveal the 'before' beneath it
    const sliderHandle = document.querySelector('.ba-handle');

    if (slider && sliderBefore && sliderHandle) {
        let isSliding = false;

        const slide = (x) => {
            // Get slider rect
            const rect = slider.getBoundingClientRect();
            // Calculate percentage
            let position = ((x - rect.left) / rect.width) * 100;
            
            // Constrain between 0 and 100
            position = Math.max(0, Math.min(position, 100));
            
            // Update the clip-path of the after image and handle position
            sliderBefore.style.clipPath = `polygon(${position}% 0, 100% 0, 100% 100%, ${position}% 100%)`;
            sliderHandle.style.left = `${position}%`;
        };

        // Mouse events
        slider.addEventListener('mousedown', (e) => {
            isSliding = true;
            slide(e.clientX);
        });

        window.addEventListener('mouseup', () => {
            isSliding = false;
        });

        window.addEventListener('mousemove', (e) => {
            if (isSliding) {
                slide(e.clientX);
            }
        });

        // Touch events for mobile
        slider.addEventListener('touchstart', (e) => {
            isSliding = true;
            slide(e.touches[0].clientX);
        });

        window.addEventListener('touchend', () => {
            isSliding = false;
        });

        window.addEventListener('touchmove', (e) => {
            if (isSliding) {
                slide(e.touches[0].clientX);
            }
        });
    }

    // 4. Lead Generation Form Submission
    const quoteForm = document.getElementById('quote-form');
    const submitBtn = document.getElementById('submit-btn');
    const formMessage = document.getElementById('form-message');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    const loader = submitBtn ? submitBtn.querySelector('.loader') : null;

    if (quoteForm) {
        quoteForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Reset messages
            showMessage('', '');

            // Basic Validation (HTML5 handles required attributes, but we can add more here if needed)
            const formData = new FormData(quoteForm);
            const data = Object.fromEntries(formData.entries());

            // Validate phone number (simple check)
            const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/im;
            if (!phoneRegex.test(data.phone)) {
                showMessage('Please enter a valid phone number.', 'error');
                return;
            }

            // Set loading state
            setLoadingState(true);

            try {
                // Call our API prepared function
                await submitLead(data);
                
                // Success State
                showMessage('Thank you! Your request has been sent. We will contact you shortly.', 'success');
                quoteForm.reset(); // Clear the form

            } catch (error) {
                // Error State
                console.error('Submission Error:', error);
                showMessage('Oops! Something went wrong. Please try again or call us directly.', 'error');
            } finally {
                // Remove loading state
                setLoadingState(false);
            }
        });
    }

    /**
     * Submit Lead Function
     * Prepared for integration with external APIs (Formspree, EmailJS, Supabase, Custom API)
     * @param {Object} formData - The structured form data
     * @returns {Promise}
     */
    async function submitLead(formData) {
        /* 
         * ==========================================
         * API ENDPOINT PLACEHOLDER
         * Replace with actual endpoint URL
         * e.g., const API_URL = 'https://formspree.io/f/your_form_id';
         * ==========================================
         */
        const API_URL = ''; // Placeholder

        return new Promise((resolve, reject) => {
            // Simulate network request for template demo
            setTimeout(() => {
                // If API_URL is empty, just mock a successful response
                if (!API_URL) {
                    console.log('Mock submission successful:', formData);
                    resolve({ success: true });
                    return;
                }

                // Example actual fetch request block:
                /*
                fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                })
                .then(response => {
                    if (response.ok) {
                        resolve(response.json());
                    } else {
                        reject(new Error('Network response was not ok.'));
                    }
                })
                .catch(error => reject(error));
                */
            }, 1500); // 1.5s simulated delay
        });
    }

    function setLoadingState(isLoading) {
        if (!submitBtn || !btnText || !loader) return;

        if (isLoading) {
            submitBtn.disabled = true;
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
        } else {
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
        }
    }

    function showMessage(msg, type) {
        if (!formMessage) return;
        
        if (msg) {
            formMessage.textContent = msg;
            formMessage.className = `form-message ${type}`;
            formMessage.classList.remove('hidden');
        } else {
            formMessage.classList.add('hidden');
            formMessage.className = 'form-message hidden';
            formMessage.textContent = '';
        }
    }
});
