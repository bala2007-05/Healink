// Main JavaScript for shared functionality across all pages
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuButton && navLinks) {
        mobileMenuButton.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('open');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (navLinks) navLinks.classList.remove('active');
                if (mobileMenuButton) mobileMenuButton.classList.remove('open');
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Video Modal Functionality
    const modal = document.getElementById("videoModal");
    const watchOverviewBtn = document.querySelector(".primary-cta");
    const closeBtn = document.querySelector(".close-modal");
    const videoPlayer = document.getElementById("videoPlayer");

    if (watchOverviewBtn) {
        watchOverviewBtn.addEventListener("click", (e) => {
            e.preventDefault();
            modal.style.display = "block";
            videoPlayer.load(); // Load the video
            videoPlayer.play(); // Auto-play the video
            // Disable body scroll when modal is open
            document.body.style.overflow = "hidden";
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
            videoPlayer.pause(); // Pause the video
            videoPlayer.currentTime = 0; // Reset to beginning
            document.body.style.overflow = "auto";
        });
    }

    if (modal) {
        window.addEventListener("click", (event) => {
            if (event.target === modal) {
                modal.style.display = "none";
                videoPlayer.pause(); // Pause the video
                videoPlayer.currentTime = 0; // Reset to beginning
                document.body.style.overflow = "auto";
            }
        });
    }

    // Contact Modal Functionality
    const contactModal = document.getElementById("contactModal");
    const contactTrigger = document.querySelector(".contact-modal-trigger");
    const contactCloseBtn = document.querySelector(".contact-close");

    if (contactTrigger) {
        contactTrigger.addEventListener("click", (e) => {
            e.preventDefault();
            contactModal.style.display = "block";
            document.body.style.overflow = "hidden";
        });
    }

    if (contactCloseBtn) {
        contactCloseBtn.addEventListener("click", () => {
            contactModal.style.display = "none";
            document.body.style.overflow = "auto";
        });
    }

    if (contactModal) {
        window.addEventListener("click", (event) => {
            if (event.target === contactModal) {
                contactModal.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    }

    // Form submission handling (for all forms)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitButton = this.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            }
            
            // In a real implementation, you would add AJAX/fetch code here
            // For now, we'll just simulate a delay
            setTimeout(() => {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = submitButton.getAttribute('data-original-text') || 'Submit';
                }
                
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'form-success-message';
                successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your submission has been received.';
                this.appendChild(successMessage);
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
                
                // Reset form if it's not the login/signup form
                if (!this.id || (this.id !== 'loginForm' && this.id !== 'signupForm')) {
                    this.reset();
                }
            }, 1500);
            
            e.preventDefault();
        });
    });

    // Animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .team-member, .sensor-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on page load

    // Nurse Auth Dropdown Functionality
    const authToggle = document.querySelector('.auth-toggle');
    const authDropdown = document.querySelector('.auth-dropdown-content');
    
    if (authToggle) {
        authToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            authDropdown.style.display = authDropdown.style.display === 'block' ? 'none' : 'block';
        });
        
        // Switch between login/signup forms
        document.querySelectorAll('.switch-form').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetForm = this.getAttribute('data-target');
                document.querySelectorAll('.auth-form').forEach(form => {
                    form.style.display = 'none';
                });
                document.getElementById(targetForm).style.display = 'block';
                
                // Store original button text if not already stored
                const submitButton = document.querySelector(`#${targetForm} .auth-submit`);
                if (submitButton && !submitButton.getAttribute('data-original-text')) {
                    submitButton.setAttribute('data-original-text', submitButton.textContent);
                }
            });
        });
        
        // Toggle password visibility
        document.querySelectorAll('.show-password').forEach(button => {
            button.addEventListener('click', function() {
                const input = this.parentElement.querySelector('input');
                const icon = this.querySelector('i');
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.replace('fa-eye', 'fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.replace('fa-eye-slash', 'fa-eye');
                }
            });
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            authDropdown.style.display = 'none';
        });
    }

    // Image Modal Functionality
    function openImageModal(imageSrc, caption) {
        const imageModal = document.getElementById("imageModal");
        const modalImage = document.getElementById("modalImage");
        const modalCaption = document.getElementById("modalCaption");
        
        if (imageModal && modalImage && modalCaption) {
            modalImage.src = imageSrc;
            modalImage.alt = caption;
            modalCaption.textContent = caption;
            imageModal.style.display = "block";
            document.body.style.overflow = "hidden";
        }
    }

    // Close image modal when clicking the close button
    const imageModal = document.getElementById("imageModal");
    const imageCloseBtn = document.querySelector(".image-close");
    
    if (imageCloseBtn) {
        imageCloseBtn.addEventListener("click", () => {
            imageModal.style.display = "none";
            document.body.style.overflow = "auto";
        });
    }
    
    if (imageModal) {
        window.addEventListener("click", (event) => {
            if (event.target === imageModal) {
                imageModal.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    }
    
    // Close image modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && imageModal && imageModal.style.display === 'block') {
            imageModal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });

    // Utility function for form validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
});

// Make openImageModal available globally
window.openImageModal = openImageModal;



