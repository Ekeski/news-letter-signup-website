// Get references to the HTML elements we need to interact with
const form = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email');
const errorMessage = document.getElementById('error-message');
const successMessage = document.querySelector('.success-message');
const dismissButton = document.getElementById('dismiss-btn');
const userEmailDisplay = document.getElementById('user-email');

// Add an event listener to the form to handle submission
form.addEventListener('submit', (e) => {
    // Prevent the default form submission behavior (which would reload the page)
    e.preventDefault();

    // Get the email value from the input field
    const email = emailInput.value;

    // Check if the email is valid using a simple regular expression
    if (validateEmail(email)) {
        // If the email is valid, perform these actions:
        
        // Hide the error message and remove the 'error' class from the input
        errorMessage.classList.remove('visible');
        emailInput.classList.remove('error');

        // Update the success message with the user's email
        userEmailDisplay.textContent = email;

        // Hide the main container (the form)
        document.querySelector('.container').classList.add('hidden');

        // Show the success message modal
        successMessage.classList.remove('hidden');

    } else {
        // If the email is NOT valid, perform these actions:
        
        // Show the error message
        errorMessage.classList.add('visible');

        // Add an 'error' class to the input field for styling
        emailInput.classList.add('error');
    }
});

// Add an event listener to the dismiss button in the success message
dismissButton.addEventListener('click', () => {
    // When the dismiss button is clicked, do the following:
    
    // Hide the success message modal
    successMessage.classList.add('hidden');

    // Show the main container (the form) again
    document.querySelector('.container').classList.remove('hidden');

    // Reset the form by clearing the email input field
    form.reset();
});

// Function to validate an email address using a regular expression
function validateEmail(email) {
    // A simple regex to check for a basic email format
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}