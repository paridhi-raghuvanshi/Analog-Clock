// Selecting clock elements
const hourHand = document.getElementById('hour-hand');
const minuteHand = document.getElementById('minute-hand');
const secondHand = document.getElementById('second-hand');

const digitalClock = document.getElementById('digital-clock');
const ticksContainer = document.getElementById('ticks');
const themeToggle = document.getElementById('theme-toggle');

// Function to update analog and digital clock
function updateClock() {

    // Current date and time
    const now = new Date();

    // Extract current hours, minutes, seconds
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    /*
        Angle Calculations

        360 degrees / 60 seconds = 6 degrees per second
        360 degrees / 60 minutes = 6 degrees per minute
        360 degrees / 12 hours = 30 degrees per hour
    */

    const secondDegrees = seconds * 6;

    const minuteDegrees = (minutes * 6) + (seconds * 0.1);

    const hourDegrees = ((hours % 12) * 30) + (minutes * 0.5);

    // Rotate hands
    secondHand.style.transform =
        `translateX(-50%) rotate(${secondDegrees}deg)`;

    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteDegrees}deg)`;

    hourHand.style.transform =
        `translateX(-50%) rotate(${hourDegrees}deg)`;

    // Digital clock formatting
    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    // Display digital time
    digitalClock.textContent =
        `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

// Function to create 60 tick marks
function createTicks() {

    for (let i = 0; i < 60; i++) {

        // Create tick element
        const tick = document.createElement('div');

        // Add tick class
        tick.classList.add('tick');

        // Every 5th tick becomes an hour mark
        if (i % 5 === 0) {
            tick.classList.add('hour');
        }

        // Rotate tick around clock
        tick.style.transform =
            `translateX(-50%) rotate(${i * 6}deg)`;

        // Append tick to container
        ticksContainer.appendChild(tick);
    }
}

// Theme toggle function
function toggleTheme() {

    // Toggle light theme class
    document.body.classList.toggle('light-theme');

    // Check current theme
    const isLightTheme =
        document.body.classList.contains('light-theme');

    // Save theme in localStorage
    localStorage.setItem(
        'theme',
        isLightTheme ? 'light' : 'dark'
    );
}

// Load saved theme from localStorage
function loadTheme() {

    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
}

// Theme button event listener
themeToggle.addEventListener('click', toggleTheme);

// Initialize everything
createTicks();
loadTheme();
updateClock();

// Update clock every second
setInterval(updateClock, 1000);