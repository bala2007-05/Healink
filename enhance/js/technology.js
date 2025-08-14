// Technology Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Animate monitoring cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe monitoring cards
    const monitoringCards = document.querySelectorAll('.monitoring-card');
    monitoringCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    // Observe alert cards
    const alertCards = document.querySelectorAll('.alert-card');
    alertCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe channel items
    const channelItems = document.querySelectorAll('.channel-item');
    channelItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(item);
    });

    // Simulate real-time data updates in device mockup
    function updateDeviceData() {
        const flowRateElement = document.querySelector('.data-item .value');
        if (flowRateElement && flowRateElement.textContent.includes('ml/hr')) {
            const currentRate = parseInt(flowRateElement.textContent);
            const newRate = currentRate + Math.floor(Math.random() * 6) - 3; // ±3 ml/hr variation
            flowRateElement.textContent = Math.max(100, Math.min(150, newRate)) + ' ml/hr';
        }
    }

    // Update device data every 5 seconds
    setInterval(updateDeviceData, 5000);

    // Alert card interactions
    const acknowledgeButtons = document.querySelectorAll('.btn-acknowledge');
    acknowledgeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const alertCard = this.closest('.alert-card');
            alertCard.style.opacity = '0.5';
            alertCard.style.transform = 'scale(0.95)';
            setTimeout(() => {
                alertCard.style.display = 'none';
            }, 300);
        });
    });

    // Details button interactions
    const detailsButtons = document.querySelectorAll('.btn-details');
    detailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Simulate opening details modal
            const alertCard = this.closest('.alert-card');
            const alertTitle = alertCard.querySelector('h4').textContent;
            const alertLocation = alertCard.querySelector('p').textContent;
            
            // You can implement a modal here to show detailed information
            console.log('Alert Details:', alertTitle, 'at', alertLocation);
        });
    });

    // Add hover effects to integration flow steps
    const flowSteps = document.querySelectorAll('.flow-step');
    flowSteps.forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        step.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Simulate system status updates
    function updateSystemStatus() {
        const statusDot = document.querySelector('.status-dot.online');
        const statusText = document.querySelector('.system-status span');
        
        if (statusDot && statusText) {
            // Simulate occasional system updates
            if (Math.random() < 0.1) { // 10% chance every 10 seconds
                statusDot.style.animation = 'none';
                statusText.textContent = 'System Update...';
                
                setTimeout(() => {
                    statusDot.style.animation = 'pulse 2s infinite';
                    statusText.textContent = 'All Systems Operational';
                }, 2000);
            }
        }
    }

    // Update system status every 10 seconds
    setInterval(updateSystemStatus, 10000);

    // Add smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation for specs cards
    const specsCards = document.querySelectorAll('.specs-card');
    specsCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.2}s`;
        observer.observe(card);
    });

    // Simulate certification badges animation
    const certItems = document.querySelectorAll('.cert-item');
    certItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = `all 0.5s ease-out ${index * 0.1}s`;
        observer.observe(item);
    });

    // Add interactive hover effects to monitoring interface
    const dataItems = document.querySelectorAll('.data-item');
    dataItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255, 255, 255, 0.1)';
            this.style.transform = 'scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.05)';
            this.style.transform = 'scale(1)';
        });
    });

    // Simulate notification channel status updates
    function updateChannelStatus() {
        const channelStatuses = document.querySelectorAll('.channel-status .status-dot');
        channelStatuses.forEach((statusDot, index) => {
            // Simulate occasional status changes
            if (Math.random() < 0.05) { // 5% chance every 15 seconds
                statusDot.style.background = '#ffaa00';
                statusDot.style.animation = 'pulse 1s infinite';
                
                setTimeout(() => {
                    statusDot.style.background = '#00ff88';
                    statusDot.style.animation = 'pulse 2s infinite';
                }, 3000);
            }
        });
    }

    // Update channel status every 15 seconds
    setInterval(updateChannelStatus, 15000);

    console.log('Technology page loaded successfully!');
});
