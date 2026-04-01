let number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let input = document.getElementById("guessInput");
    let guess = input.value;

    if (guess === "") return;

    attempts++;

    if (guess == number) {
        document.getElementById("message").innerText = "🎉 Correct!";
        document.getElementById("attempts").innerText = "Attempts: " + attempts;
    } 
    else if (guess > number) {
        document.getElementById("message").innerText = "Too high!";
    } 
    else {
        document.getElementById("message").innerText = "Too low!";
    }

    // clear input after guess
    input.value = "";
}

// Enter key support
document.getElementById("guessInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});