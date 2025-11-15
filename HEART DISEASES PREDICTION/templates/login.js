function validateForm() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');

    // Hardcoded credentials for demonstration purposes
    const correctUsername = 'user';
    const correctPassword = 'pass';

    if (username === correctUsername && password === correctPassword) {
        window.location.href = 'index.html'; // Navigate to home page
        return false; // Prevent form submission
    } else {
        errorMessage.textContent = 'Incorrect username or password';
        return false; // Prevent form submission
    }

}