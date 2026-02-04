window.onload = function() {
  updateDateTime();
  setInterval(updateDateTime, 1000); // Realtime clock
  fetchRecommendations();
  fetchTrainDetails();
  setupLogout();
};

function updateDateTime() {
  const now = new Date();
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
  const dateString = now.toLocaleDateString('en-US', dateOptions);
  const timeString = now.toLocaleTimeString('en-US', timeOptions);
  document.getElementById('datetime').textContent = `${dateString} | ${timeString}`;
}

function fetchRecommendations() {
  const recoBox = document.getElementById('recommendation-box');
  recoBox.innerHTML = '';
  const recommendation = {
    suggestion: "Hold Freight Train 205 for 7 mins; allow Express Train 101 to pass first.",
    id: "REC-456"
  };

  const recItem = document.createElement('div');
  recItem.className = 'recommendation-item';
  recItem.innerHTML = `
    <p class="suggestion-text">${recommendation.suggestion}</p>
    <div class="action-buttons">
      <button class="accept-btn"><i class="fas fa-check"></i> Accept</button>
      <button class="reject-btn"><i class="fas fa-times"></i> Reject</button>
    </div>
  `;
  recoBox.appendChild(recItem);

  recItem.querySelector('.accept-btn').addEventListener('click', () => {
    alert(`Recommendation ${recommendation.id} accepted!`);
  });

  recItem.querySelector('.reject-btn').addEventListener('click', () => {
    alert(`Recommendation ${recommendation.id} rejected!`);
  });
}

function fetchTrainDetails() {
  // Replace this with actual API fetch in real use
  const trainData = [
    { train_no: "101", train_name: "Express", status: "On Time", location: "Junction X", priority: "High" },
    { train_no: "205", train_name: "Freight", status: "15min Delayed", location: "Station A", priority: "Low" },
    { train_no: "309", train_name: "Local", status: "On Time", location: "Station B", priority: "Medium" }
  ];

  const detailsList = document.getElementById('train-details-list');
  detailsList.innerHTML = '';
  trainData.forEach(train => {
    const trainDiv = document.createElement('div');
    trainDiv.className = 'train-item';
    trainDiv.innerHTML = `
      <h3>Train ${train.train_no} - ${train.train_name}</h3>
      <p><strong>Status:</strong> ${train.status}</p>
      <p><strong>Location:</strong> ${train.location}</p>
      <p><strong>Priority:</strong> ${train.priority}</p>
    `;
    detailsList.appendChild(trainDiv);
  });
}

function setupLogout() {
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      // Add logic for session clear/token removal as needed
      window.location.href = 'login.html';
    });
  }
}
