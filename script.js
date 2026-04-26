// Simulated Inventory Counter for Pre-orders
// In a real scenario, this could be fetched from a simple Google Sheet or Paystack API
const totalUnits = 50;
let unitsReserved = 1; // Start with the first reserve

const counterElement = document.getElementById('counter-badge');

function updateCounter() {
    // Just a fun visual effect for the landing page
    // We can manually update this as orders come in
    const formattedNum = unitsReserved.toString().padStart(2, '0');
    counterElement.innerText = `${formattedNum} / ${totalUnits} UNITS RESERVED`;
}

// Simple smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

updateCounter();
