document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // Here you would typically send to a server
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
    this.reset();
});