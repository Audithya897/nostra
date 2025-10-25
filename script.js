document.addEventListener('DOMContentLoaded', function() {
    // Find the hamburger icon
    const menuToggle = document.querySelector('.navbar__menu-toggle');

    // Find the navigation links
    const navLinks = document.querySelector('.navbar__s2');

    // Add a click event listener to the icon
    menuToggle.addEventListener('click', function() {
        // When clicked, add or remove the 'active' class from the links
        navLinks.classList.toggle('active');
    });
});

// This waits for your HTML page to be fully loaded before running any JS
document.addEventListener('DOMContentLoaded', function() {

    // 1. Get the search bar element
    const searchInput = document.querySelector('.search-input');

    // 2. Get all the product cards
    const allCards = document.querySelectorAll('.collection-card');

    // 3. Add an event listener that fires every time you type a key
    searchInput.addEventListener('keyup', function() {
        
        // 4. Get the text the user typed, and make it lowercase
        const searchTerm = searchInput.value.toLowerCase();

        // 5. Loop through every single product card
        allCards.forEach(function(card) {
            
            // 6. Find the product title (the <h5>) inside the card
            const productTitle = card.querySelector('h5').textContent.toLowerCase();

            // 7. Check if the product title includes the search text
            if (productTitle.includes(searchTerm)) {
                // If it does, show the card
                card.style.display = ""; // Reverts to default (visible)
            } else {
                // If it doesn't, hide the card
                card.style.display = "none";
            }
        });
    });
});

