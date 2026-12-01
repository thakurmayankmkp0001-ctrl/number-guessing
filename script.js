
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");
    let numberBox = document.querySelector(".number-box");

    if (guess < 1 || guess > 100 || !Number.isInteger(guess)) {
        message.textContent = "⚠️ Enter a number between 1 and 100!";
        return;
    }

    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if (guess < randomNumber) {
        message.textContent = "📉 Too low! Try a bigger number.";
    }
    else if (guess > randomNumber) {
        message.textContent = "📈 Too high! Try a smaller number.";
    }
    else {
        message.textContent = `🎉 Correct! You won in ${attempts} attempts!`;
        numberBox.textContent = randomNumber;
        numberBox.style.borderColor = "#22c55e";
        numberBox.style.color = "#22c55e";
        document.getElementById("guessInput").disabled = true;
        document.querySelector("button").disabled = true;
    }
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("attempts").textContent = 0;
    document.getElementById("message").textContent = "Let's start guessing!";
    document.getElementById("guessInput").value = "";
    document.getElementById("guessInput").disabled = false;

    let numberBox = document.querySelector(".number-box");
    numberBox.textContent = "?";
    numberBox.style.borderColor = "#38bdf8";
    numberBox.style.color = "#38bdf8";

    document.querySelector("button").disabled = false;
}
