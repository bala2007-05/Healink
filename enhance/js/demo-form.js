// Demo Request Form Functionality
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('demoForm');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    let currentStep = 1;
    const totalSteps = steps.length;

    // Initialize form
    function initForm() {
        updateProgressBar();
        updateNavigationButtons();
        setMinDate();
        setupEventListeners();
    }

    // Set minimum date for demo date input
    function setMinDate() {
        const demoDateInput = document.getElementById('demoDate');
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minDate = tomorrow.toISOString().split('T')[0];
        demoDateInput.min = minDate;
    }

    // Setup event listeners
    function setupEventListeners() {
        // Demo mode radio buttons
        const demoModeRadios = document.querySelectorAll('input[name="demoMode"]');
        demoModeRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                const onsiteLocationGroup = document.getElementById('onsiteLocationGroup');
                if (this.value === 'onsite') {
                    onsiteLocationGroup.style.display = 'block';
                } else {
                    onsiteLocationGroup.style.display = 'none';
                }
            });
        });

        // Existing system radio buttons
        const existingSystemRadios = document.querySelectorAll('input[name="existingSystem"]');
        existingSystemRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                const existingSystemGroup = document.getElementById('existingSystemGroup');
                if (this.value === 'yes') {
                    existingSystemGroup.style.display = 'block';
                } else {
                    existingSystemGroup.style.display = 'none';
                }
            });
        });

        // Navigation buttons
        nextBtn.addEventListener('click', nextStep);
        prevBtn.addEventListener('click', prevStep);
        
        // Form submission
        form.addEventListener('submit', handleFormSubmission);
    }

    // Next step function
    function nextStep() {
        if (validateCurrentStep()) {
            if (currentStep < totalSteps) {
                steps[currentStep - 1].classList.remove('active');
                currentStep++;
                steps[currentStep - 1].classList.add('active');
                updateProgressBar();
                updateNavigationButtons();
                
                // If moving to review step, populate review
                if (currentStep === 5) {
                    populateReview();
                }
            }
        }
    }

    // Previous step function
    function prevStep() {
        if (currentStep > 1) {
            steps[currentStep - 1].classList.remove('active');
            currentStep--;
            steps[currentStep - 1].classList.add('active');
            updateProgressBar();
            updateNavigationButtons();
        }
    }

    // Update progress bar
    function updateProgressBar() {
        progressSteps.forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber === currentStep) {
                step.classList.add('active');
            } else if (stepNumber < currentStep) {
                step.classList.add('completed');
            }
        });
    }

    // Update navigation buttons
    function updateNavigationButtons() {
        prevBtn.style.display = currentStep === 1 ? 'none' : 'flex';
        nextBtn.style.display = currentStep === totalSteps ? 'none' : 'flex';
        submitBtn.style.display = currentStep === totalSteps ? 'flex' : 'none';
    }

    // Validate current step
    function validateCurrentStep() {
        const currentStepElement = steps[currentStep - 1];
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                showFieldError(field, 'This field is required');
                isValid = false;
            } else {
                clearFieldError(field);
            }
        });

        // Additional validation for specific fields
        if (currentStep === 1) {
            const email = document.getElementById('email');
            if (email.value && !isValidEmail(email.value)) {
                showFieldError(email, 'Please enter a valid email address');
                isValid = false;
            }
        }

        if (currentStep === 3) {
            const purposeCheckboxes = currentStepElement.querySelectorAll('input[name="purpose"]:checked');
            if (purposeCheckboxes.length === 0) {
                showStepError('Please select at least one purpose for the demo');
                isValid = false;
            }
        }

        return isValid;
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show field error
    function showFieldError(field, message) {
        clearFieldError(field);
        field.style.borderColor = '#e74c3c';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.85rem';
        errorDiv.style.marginTop = '5px';
        field.parentNode.appendChild(errorDiv);
    }

    // Clear field error
    function clearFieldError(field) {
        field.style.borderColor = '';
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    // Show step error
    function showStepError(message) {
        const currentStepElement = steps[currentStep - 1];
        let errorDiv = currentStepElement.querySelector('.step-error');
        
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'step-error';
            errorDiv.style.color = '#e74c3c';
            errorDiv.style.backgroundColor = '#fdf2f2';
            errorDiv.style.border = '1px solid #fecaca';
            errorDiv.style.borderRadius = '8px';
            errorDiv.style.padding = '12px';
            errorDiv.style.marginBottom = '20px';
            errorDiv.style.fontSize = '0.9rem';
            currentStepElement.querySelector('.form-grid').insertBefore(errorDiv, currentStepElement.querySelector('.form-grid').firstChild);
        }
        
        errorDiv.textContent = message;
    }

    // Populate review section
    function populateReview() {
        // Personal Information
        const personalReview = document.getElementById('personalReview');
        const fullName = document.getElementById('fullName').value;
        const designation = document.getElementById('designation').value;
        const organization = document.getElementById('organization').value;
        const email = document.getElementById('email').value;
        const mobile = document.getElementById('mobile').value;
        
        personalReview.innerHTML = `
            <strong>Name:</strong> ${fullName}<br>
            <strong>Role:</strong> ${designation}<br>
            <strong>Organization:</strong> ${organization}<br>
            <strong>Email:</strong> ${email}<br>
            <strong>Mobile:</strong> ${mobile}
        `;

        // Demo Preferences
        const demoReview = document.getElementById('demoReview');
        const demoMode = document.querySelector('input[name="demoMode"]:checked')?.value;
        const demoDate = document.getElementById('demoDate').value;
        const demoTime = document.getElementById('demoTime').value;
        const deviceCount = document.getElementById('deviceCount').value;
        
        demoReview.innerHTML = `
            <strong>Demo Mode:</strong> ${demoMode === 'virtual' ? 'Virtual/Online' : 'On-Site'}<br>
            <strong>Date:</strong> ${demoDate}<br>
            <strong>Time:</strong> ${demoTime}<br>
            <strong>Devices:</strong> ${deviceCount}
        `;

        // Use Case Details
        const useCaseReview = document.getElementById('useCaseReview');
        const purposes = Array.from(document.querySelectorAll('input[name="purpose"]:checked'))
            .map(cb => cb.parentNode.querySelector('span').textContent);
        const features = document.getElementById('features').value;
        const bedCount = document.getElementById('bedCount').value;
        
        useCaseReview.innerHTML = `
            <strong>Purposes:</strong> ${purposes.join(', ')}<br>
            <strong>Features of Interest:</strong> ${features || 'Not specified'}<br>
            <strong>Beds/Wards:</strong> ${bedCount || 'Not specified'}
        `;

        // Budget Context
        const budgetReview = document.getElementById('budgetReview');
        const decisionRole = document.getElementById('decisionRole').value;
        const budget = document.getElementById('budget').value;
        const fundingType = document.getElementById('fundingType').value;
        const timeline = document.getElementById('timeline').value;
        
        budgetReview.innerHTML = `
            <strong>Decision Role:</strong> ${decisionRole}<br>
            <strong>Budget:</strong> ${budget || 'Not specified'}<br>
            <strong>Funding Type:</strong> ${fundingType || 'Not specified'}<br>
            <strong>Timeline:</strong> ${timeline || 'Not specified'}
        `;
    }

    // Handle form submission
    function handleFormSubmission(e) {
        e.preventDefault();
        
        if (!validateCurrentStep()) {
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            showSuccessMessage();
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Request';
        }, 2000);
    }

    // Show success message
    function showSuccessMessage() {
        const formContainer = document.querySelector('.form-container');
        formContainer.innerHTML = `
            <div class="success-message" style="text-align: center; padding: 60px 40px;">
                <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 30px;">
                    <i class="fas fa-check" style="font-size: 2rem; color: white;"></i>
                </div>
                <h2 style="color: var(--primary-dark); margin-bottom: 15px; font-size: 2rem;">Demo Request Submitted!</h2>
                <p style="color: var(--text-light); font-size: 1.1rem; margin-bottom: 30px; line-height: 1.6;">
                    Thank you for your interest in SmartDrip! We've received your demo request and will contact you within 24 hours to confirm the details.
                </p>
                <div style="background: var(--primary-light); border-radius: 12px; padding: 20px; margin-bottom: 30px;">
                    <h3 style="color: var(--primary-dark); margin-bottom: 10px; font-size: 1.1rem;">What's Next?</h3>
                    <ul style="text-align: left; color: var(--text); line-height: 1.6;">
                        <li>We'll review your requirements and customize the demo</li>
                        <li>You'll receive a confirmation email with demo details</li>
                        <li>Our team will prepare a personalized demonstration</li>
                        <li>We'll answer all your questions during the session</li>
                    </ul>
                </div>
                <a href="index.html" class="btn-primary" style="text-decoration: none;">
                    <i class="fas fa-home"></i> Back to Home
                </a>
            </div>
        `;
    }

    // Initialize the form
    initForm();
});
