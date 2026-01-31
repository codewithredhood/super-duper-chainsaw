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

// Game logic
function hideAllGames() {
    document.getElementById('gameArea7').style.display = 'none';
    document.getElementById('gameArea11').style.display = 'none';
    document.getElementById('gameArea14').style.display = 'none';
}

document.getElementById('game7').addEventListener('click', function() {
    hideAllGames();
    document.getElementById('gameArea7').style.display = 'block';
});

document.getElementById('game11').addEventListener('click', function() {
    hideAllGames();
    document.getElementById('gameArea11').style.display = 'block';
});

document.getElementById('game14').addEventListener('click', function() {
    hideAllGames();
    document.getElementById('gameArea14').style.display = 'block';
});

// Game 7: Click on computer
document.getElementById('comp').addEventListener('click', function() {
    document.getElementById('result7').textContent = 'Correct! You clicked the computer! 🎉';
});

document.getElementById('phone').addEventListener('click', function() {
    document.getElementById('result7').textContent = 'Oops! That\'s a phone. Try the computer! 🖥️';
});

// Game 7b: Tech or Not?
document.getElementById('techYes').addEventListener('click', function() {
    document.getElementById('result7b').textContent = 'Yes! A robot is technology. 🤖';
});

document.getElementById('techNo').addEventListener('click', function() {
    document.getElementById('result7b').textContent = 'Wrong! A robot is technology. Try again! 🤖';
});

// Game 11: Quiz
function checkAnswer(answer) {
    if (answer === 'Central Processing Unit') {
        document.getElementById('result11').textContent = 'Correct! CPU is the brain of the computer. 🧠';
    } else {
        document.getElementById('result11').textContent = 'Wrong! Try again. 🤔';
    }
}

// Game 11b: Quiz 2
function checkAnswer2(answer) {
    if (answer === 'HyperText Markup Language') {
        document.getElementById('result11b').textContent = 'Correct! HTML is for web pages. 🌐';
    } else {
        document.getElementById('result11b').textContent = 'Wrong! Try again. 🤔';
    }
}

// Game 14: Code challenge
document.getElementById('runCode').addEventListener('click', function() {
    const code = document.getElementById('codeInput').value.trim();
    if (code.includes("console.log('Hello Tech!')") || code.includes('console.log("Hello Tech!")')) {
        document.getElementById('result14').textContent = 'Great! Your code works. Hello Tech! 👋';
    } else {
        document.getElementById('result14').textContent = 'Not quite right. Try: console.log(\'Hello Tech!\'); 💻';
    }
});

// Game 14b: Code challenge 2
document.getElementById('runCode2').addEventListener('click', function() {
    const code = document.getElementById('codeInput2').value.trim();
    if (code.includes("console.log(2 + 2)") || code.includes("console.log(4)")) {
        document.getElementById('result14b').textContent = 'Awesome! 2 + 2 = 4. You got it! ➕';
    } else {
        document.getElementById('result14b').textContent = 'Not quite. Try: console.log(2 + 2); or console.log(4); 💻';
    }
});