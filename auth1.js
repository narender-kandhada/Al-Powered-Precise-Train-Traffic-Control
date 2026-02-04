document.getElementById('loginForm').onsubmit = function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  fetch('http://127.0.0.1:5000/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
  .then(response => response.json())
  .then(data => {
    if (data.status === 'Login successful') {
      // Redirect to dashboard page on success
      window.location.href = 'dashboard.html';
    } else {
      alert('Login failed: ' + data.status);
    }
  })
  .catch(error => {
    console.error('Login error:', error);
    alert('Error during login. Try again.');
  });
};
