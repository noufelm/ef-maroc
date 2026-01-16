// Update the year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// Set the countdown timer (you can adjust the target date)
// Example: maintenance ends in 2 hours from now
const countdownDate = new Date().getTime() + (2 * 60 * 60 * 1000);

function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;
    
    // Calculate time remaining
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Display the result
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    
    // If the countdown is finished, display a message
    if (distance < 0) {
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
    }
}

// Update countdown every second
updateCountdown();
setInterval(updateCountdown, 1000);
