let selectedAge = '';

document.getElementById('ageSelect').addEventListener('change', function() {
    selectedAge = this.value;
});

document.getElementById('factBtn').addEventListener('click', function() {
    const facts = {
        '7-10': [
            "The first computer was called ENIAC and was as big as a room!",
            "Computers can play games and help you learn!",
            "The internet is like a big library you can visit from home."
        ],
        '11-13': [
            "Coding is like writing a recipe for a computer to follow.",
            "There are more apps on phones than stars in the sky!",
            "Robots can help people in hospitals and factories."
        ],
        '14-16': [
            "Artificial Intelligence (AI) can learn and make decisions like humans.",
            "The internet connects billions of devices worldwide.",
            "Cybersecurity protects our digital world from hackers."
        ],
        '': [
            "The first computer was called ENIAC and was as big as a room!",
            "The internet was invented in the 1960s.",
            "Coding is like giving instructions to a computer.",
            "There are more computers in the world than people!",
            "The word 'robot' comes from a Czech word meaning 'forced labor'."
        ]
    };
    const ageFacts = facts[selectedAge] || facts[''];
    const randomFact = ageFacts[Math.floor(Math.random() * ageFacts.length)];
    document.getElementById('fact').textContent = randomFact;
});