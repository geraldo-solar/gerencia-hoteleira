// Populate the dashboard with sample data.  These values act as
// placeholders until live data is connected via Firebase or another
// backend.  All DOM manipulations occur after the document has
// finished loading.

document.addEventListener('DOMContentLoaded', () => {
  // Summary cards definitions.  Emojis are used as simple icons to
  // avoid additional dependencies.  Feel free to replace them with
  // images or SVGs that match your branding.
  const summaryData = [
    { title: 'Quartos Ocupados', value: '150 / 200', emoji: '🛌' },
    { title: 'Hóspedes',        value: '320',         emoji: '👥' },
    { title: 'Consumos (R$)',    value: '12.300',      emoji: '🍽️' },
    { title: 'Receita (R$)',     value: '45.800',      emoji: '💰' },
  ];
  const cardsContainer = document.getElementById('summary-cards');
  summaryData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="icon">${item.emoji}</div>
      <div class="value">${item.value}</div>
      <div class="label">${item.title}</div>
    `;
    cardsContainer.appendChild(card);
  });

  // Chart data for occupancy over the last 7 days.  Chart.js will
  // automatically assign a default colour palette.  The dataset name
  // appears in the legend when there are multiple datasets.
  const occupancyCtx = document.getElementById('occupancyChart').getContext('2d');
  const occupancyChart = new Chart(occupancyCtx, {
    type: 'bar',
    data: {
      labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      datasets: [
        {
          label: 'Ocupação (%)',
          data: [75, 82, 68, 88, 92, 95, 80],
          // colours intentionally omitted to let Chart.js choose
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
        },
      },
      plugins: {
        legend: {
          display: false,
        },
        title: {
          display: false,
        },
      },
    },
  });

  // Sample check‑ins data.  Each entry corresponds to a room, guest and
  // arrival time.  Replace or extend this array when integrating with
  // Firebase.
  const upcomingCheckins = [
    { room: '101', guest: 'João S.', time: '12:00' },
    { room: '204', guest: 'Maria A.', time: '14:00' },
    { room: '305', guest: 'Carlos M.', time: '15:30' },
    { room: '412', guest: 'Ana P.', time: '17:00' },
  ];
  const tableBody = document.querySelector('#checkins-table tbody');
  upcomingCheckins.forEach(entry => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${entry.room}</td>
      <td>${entry.guest}</td>
      <td>${entry.time}</td>
    `;
    tableBody.appendChild(row);
  });

  // Placeholder for Firebase integration.  You can initialise
  // Firebase here and fetch real data to update the dashboard.  For
  // example:
  //
  //   import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js';
  //   import { getFirestore, collection, getDocs } from 'https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js';
  //   const firebaseConfig = { /* your config */ };
  //   const app = initializeApp(firebaseConfig);
  //   const db = getFirestore(app);
  //   // Fetch data and update DOM accordingly
});