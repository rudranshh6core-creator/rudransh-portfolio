(function () {
    [...document.querySelectorAll(".control")].forEach(button => {
        button.addEventListener("click", function() {
            document.querySelector(".active-btn").classList.remove("active-btn");
            this.classList.add("active-btn");
            document.querySelector(".active").classList.remove("active");
            document.getElementById(button.dataset.id).classList.add("active");
        })
    });
    document.querySelector(".theme-btn").addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    })
})();

document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const button = form.querySelector('.custom-send-btn');
    const originalText = button.querySelector('.btn-text').textContent;
    
    // Show loading state
    button.querySelector('.btn-text').textContent = 'Sending...';
    button.disabled = true;
    
    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Show success message
            button.querySelector('.btn-text').textContent = 'Message Sent!';
            button.style.backgroundColor = '#00ff88';
            button.style.borderColor = '#00cc6a';
            button.style.color = '#2c3e50';
            
            // Reset form
            form.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                button.querySelector('.btn-text').textContent = originalText;
                button.disabled = false;
                button.style.backgroundColor = '#2c3e50';
                button.style.borderColor = '#00ff88';
                button.style.color = 'white';
            }, 3000);
        } else {
            throw new Error('Form submission failed');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        button.querySelector('.btn-text').textContent = 'Error - Try Again';
        button.disabled = false;
        
        // Reset button after 3 seconds
        setTimeout(() => {
            button.querySelector('.btn-text').textContent = originalText;
        }, 3000);
    });
});