 
        // Get DOM elements
        const orderButton = document.getElementById('orderButton');
        const orderModal = document.getElementById('orderModal');
        const thankYouModal = document.getElementById('thankYouModal');
        const closeButtons = document.querySelectorAll('.close-modal');
        const contactForm = document.getElementById('contactForm');
        const orderForm = document.getElementById('orderForm');

        // Open order modal
        orderButton.addEventListener('click', () => {
            orderModal.style.display = 'flex';
        });

        // Close modals
        closeButtons.forEach(button => {
            button.addEventListener('click', () => {
                orderModal.style.display = 'none';
                thankYouModal.style.display = 'none';
            });
        });

        // Close modal when clicking outside
        window.addEventListener('click', (event) => {
            if (event.target === orderModal) {
                orderModal.style.display = 'none';
            }
            if (event.target === thankYouModal) {
                thankYouModal.style.display = 'none';
            }
        });

        // Handle contact form submission
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            contactForm.reset();
            thankYouModal.style.display = 'flex';
        });

        // Handle order form submission
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            orderForm.reset();
            orderModal.style.display = 'none';
            thankYouModal.style.display = 'flex';
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 60,
                        behavior: 'smooth'
                    });
                }
            });
        });
   
