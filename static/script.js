
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;
let roundCount = 0;
let busy = false;

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

async function playGame(choice) {

    if (busy) return;

    busy = true;

    document.getElementById("error").textContent = "";

    try {

        const response = await fetch("/play", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                choice: choice
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Game error");
        }

        roundCount++;

        document.getElementById("playerChoice").textContent =
            emojis[data.player];

        document.getElementById("computerChoice").textContent =
            emojis[data.computer];

        document.getElementById("playerName").textContent =
            data.player;

        document.getElementById("computerName").textContent =
            data.computer;

        document.getElementById("round").textContent =
            "ROUND " + roundCount;

        const resultText = document.getElementById("resultText");
        const resultHint = document.getElementById("resultHint");

        if (data.result === "win") {

            playerScore++;

            resultText.textContent = "🎉 YOU WIN!";
            resultHint.textContent =
                "Amazing! You defeated the computer.";

        } else if (data.result === "lose") {

            computerScore++;

            resultText.textContent = "🤖 COMPUTER WINS!";
            resultHint.textContent =
                "Good try! Try another round.";

        } else {

            drawScore++;

            resultText.textContent = "🤝 IT'S A DRAW!";
            resultHint.textContent =
                "Both selected the same move.";

        }

        document.getElementById("playerScore").textContent =
            playerScore;

        document.getElementById("computerScore").textContent =
            computerScore;

        document.getElementById("drawScore").textContent =
            drawScore;

    } catch (error) {

        document.getElementById("error").textContent =
            error.message + " Please check your Flask server.";

    } finally {

        busy = false;

    }
}


function resetGame() {

    playerScore = 0;
    computerScore = 0;
    drawScore = 0;
    roundCount = 0;

    document.getElementById("playerScore").textContent = "0";
    document.getElementById("computerScore").textContent = "0";
    document.getElementById("drawScore").textContent = "0";

    document.getElementById("playerChoice").textContent = "❔";
    document.getElementById("computerChoice").textContent = "❔";

    document.getElementById("playerName").textContent = "Waiting...";
    document.getElementById("computerName").textContent = "Waiting...";

    document.getElementById("resultText").textContent =
        "Ready to Play?";

    document.getElementById("resultHint").textContent =
        "Choose your move below!";

    document.getElementById("round").textContent = "ROUND 0";

    document.getElementById("error").textContent = "";

}
