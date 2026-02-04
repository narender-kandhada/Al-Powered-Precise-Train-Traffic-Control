// alerts.js
const alerts = [
  {id: 1, message: 'Delay at Kolkata station', time: '11:45'},
  {id: 2, message: 'Track maintenance between Delhi and Agra', time: '12:00'}
];

window.onload = function() {
  const list = document.getElementById('alertsList');
  alerts.forEach(alert => {
    const li = document.createElement('li');
    li.textContent = `${alert.time} - ${alert.message}`;
    list.appendChild(li);
  });
};
