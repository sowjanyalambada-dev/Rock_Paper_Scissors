
function setName() {

    let name = document.getElementById("playerName").value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    fetch("/set_name", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: name })
    })
    .then(response => response.json())
    .then(data => {

        if (data.error) {
            alert(data.error);
            return;
        }

        document.getElementById("welcome").innerText =
            "Welcome, " + data.name + "!";

        document.getElementById("playerName").value = "";

    })
    .catch(error => {
        alert("Something went wrong. Please try again.");
    });
}


function playGame(choice) {

    fetch("/play", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ choice: choice })
    })

    .then(response => response.json())

    .then(data => {

        if (data.error) {
            alert(data.error);
            return;
        }

        document.getElementById("humanChoice").innerText =
            "Your choice: " + data.human;

        document.getElementById("computerChoice").innerText =
            "Computer choice: " + data.computer;

        document.getElementById("humanScore").innerText =
            data.human_score;

        document.getElementById("computerScore").innerText =
            data.computer_score;

        document.getElementById("drawScore").innerText =
            data.draws;

        let playerName = document.getElementById("welcome").innerText
            .replace("Welcome, ", "")
            .replace("!", "");

        if (data.winner === "Draw") {

            document.getElementById("result").innerText =
                "It's a Draw!";

        } else if (data.winner === "Computer") {

            document.getElementById("result").innerText =
                "Computer Wins!";

        } else {

            document.getElementById("result").innerText =
                playerName + " Wins!";

        }

    })

    .catch(error => {
        alert("Unable to connect to the game. Please restart the server.");
    });
}


function resetGame() {

    fetch("/reset", {
        method: "POST"
    })

    .then(response => response.json())

    .then(data => {

        document.getElementById("humanScore").innerText = "0";
        document.getElementById("computerScore").innerText = "0";
        document.getElementById("drawScore").innerText = "0";

        document.getElementById("humanChoice").innerText =
            "Your choice: -";

        document.getElementById("computerChoice").innerText =
            "Computer choice: -";

        document.getElementById("result").innerText =
            "Game reset! Make your move.";

    })

    .catch(error => {
        alert("Unable to reset the game.");
    });
}
