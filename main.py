
from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

choices = ["rock", "paper", "scissors"]

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/play", methods=["POST"])
def play():
    data = request.get_json(silent=True) or {}
    player = data.get("choice", "").lower()

    if player not in choices:
        return jsonify({"error": "Invalid choice"}), 400

    computer = random.choice(choices)

    if player == computer:
        result = "draw"
        message = "It's a Draw!"

    elif (
        (player == "rock" and computer == "scissors")
        or (player == "paper" and computer == "rock")
        or (player == "scissors" and computer == "paper")
    ):
        result = "win"
        message = "You Win!"

    else:
        result = "lose"
        message = "Computer Wins!"

    return jsonify({
        "player": player,
        "computer": computer,
        "result": result,
        "message": message
    })


if __name__ == "__main__":
    app.run(debug=True)
