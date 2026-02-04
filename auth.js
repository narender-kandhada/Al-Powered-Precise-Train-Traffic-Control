document.getElementById('signupForm').onsubmit = function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  fetch('http://127.0.0.1:5000/signup', {  // Adjust URL if needed
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      username: username,
      password: password
    })
  })
  .then(response => response.json())
  .then(data => {
    alert(data.status);   // Show success/failure message

    if (data.status === 'Signup successful') {
      // Optional: redirect to login page
      window.location.href = 'login.html';
    }
  })
  .catch(error => {
    console.error('Error:', error);
    alert('Signup failed, please try again.');
  });
}
