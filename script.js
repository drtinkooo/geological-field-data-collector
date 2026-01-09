// Key for storing data in localStorage
const STORAGE_KEY = 'geologicalObservations';

// DOM elements
const form = document.getElementById('observationForm');
const tableBody = document.getElementById('tableBody');
const clearBtn = document.getElementById('clearBtn');
const noDataMessage = document.getElementById('noDataMessage');

// Load observations from localStorage
function loadObservations() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

// Save observations to localStorage
function saveObservations(observations) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(observations));
}

// Display observations in the table
function displayObservations() {
    const observations = loadObservations();

    // Clear existing rows
    tableBody.innerHTML = '';

    // Show/hide "no data" message
    if (observations.length === 0) {
        noDataMessage.style.display = 'block';
        document.getElementById('observationsTable').style.display = 'none';
    } else {
        noDataMessage.style.display = 'none';
        document.getElementById('observationsTable').style.display = 'table';

        // Add each observation as a table row
        observations.forEach(obs => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${escapeHtml(obs.id)}</td>
                <td>${escapeHtml(obs.rockType)}</td>
                <td>${obs.latitude}</td>
                <td>${obs.longitude}</td>
                <td>${escapeHtml(obs.notes)}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const observation = {
        id: document.getElementById('obsId').value.trim(),
        rockType: document.getElementById('rockType').value.trim(),
        latitude: parseFloat(document.getElementById('latitude').value),
        longitude: parseFloat(document.getElementById('longitude').value),
        notes: document.getElementById('notes').value.trim()
    };

    // Load existing observations
    const observations = loadObservations();

    // Add new observation to the array
    observations.push(observation);

    // Save back to localStorage
    saveObservations(observations);

    // Update the display
    displayObservations();

    // Reset the form
    form.reset();

    // Show success feedback
    alert('Observation saved successfully!');
});

// Handle clear all data
clearBtn.addEventListener('click', function() {
    // Confirm before clearing
    if (confirm('Are you sure you want to delete all observations? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY);
        displayObservations();
        alert('All data has been cleared.');
    }
});

// Initial load - display any existing observations
displayObservations();
