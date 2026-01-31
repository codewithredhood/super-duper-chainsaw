document.getElementById('factBtn').addEventListener('click', function() {
    const facts = [
        "The first computer was called ENIAC and was as big as a room!",
        "The internet was invented in the 1960s.",
        "Coding is like giving instructions to a computer.",
        "There are more computers in the world than people!",
        "The word 'robot' comes from a Czech word meaning 'forced labor'."
    ];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    document.getElementById('fact').textContent = randomFact;
});