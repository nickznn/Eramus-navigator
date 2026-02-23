// TEST: If you see this popup, the file is connected correctly!
console.log("JavaScript is loaded and running!");

const activities = [
    "Hit the Gym 🏋️", "Visit a Museum 🖼️", "Go Sightseeing 📸",
    "Focus on Studies 📚", "Practice Spanish 🗣️", "Meet New People 🤝",
    "Cook a Great Meal 🍳", "Rest and Recharge 😴", "Go for Tapas 🍻"
];

const decideBtn = document.getElementById('decide-btn');
const display = document.getElementById('result-display');
const shareBtn = document.getElementById('share-btn');

// Safety Check: If the button isn't found, tell us in the console
if (!decideBtn) {
    console.error("Error: Could not find the button! Check your HTML IDs.");
}

decideBtn.addEventListener('click', () => {
    display.textContent = "Analyzing possibilities...";
    shareBtn.style.display = "none";

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * activities.length);
        const choice = activities[randomIndex];

        display.textContent = `You should: ${choice}`;

        const msg = encodeURIComponent(`Hey! The Erasmus Navigator says we should: ${choice}. Interested?`);
        shareBtn.href = `https://wa.me/?text=${msg}`;
        shareBtn.style.display = "inline-block";
    }, 500);
});