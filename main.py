
from flask import Flask, render_template, request, jsonify, session
import random

app = Flask(__name__)
app.secret_key = "rock_paper_scissors_secret"

class Player:

    def __init__(self, name):
        self.name = name
        self.choice = ""

    def make_choice(self, choice):
        self.choice = choice


class HumanPlayer(Player):

    def make_choice(self, choice):
        choice = choice.capitalize()

        if choice not in ["Rock", "Paper", "Scissors"]:
            return False

        self.choice = choice
        return True


class ComputerPlayer(Player):

    def make_choice(self):
        self.choice = random.choice(
            ["Rock", "Paper", "Scissors"]
        )
        return self.choice


class Game:

    def __init__(self, name="Player"):
        self.human = HumanPlayer(name)
        self.computer = ComputerPlayer("Computer")

    def determine_winner(self):

        human = self.human.choice
        computer = self.computer.choice

        if human == computer:
            return "Draw"

        if (
            (human == "Rock" and computer == "Scissors") or
            (human == "Paper" and computer == "Rock") or
            (human == "Scissors" and computer == "Paper")
        ):
            return self.human.name

        return "Computer"

    def play_round(self, choice):

        if not self.human.make_choice(choice):
            return None

        self.computer.make_choice()

        winner = self.determine_winner()

        return {
            "human": self.human.choice,
            "computer": self.computer.choice,
            "winner": winner
        }


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/play", methods=["POST"])
def play():

    data = request.get_json()

    if not data or not isinstance(data.get("choice"), str):
        return jsonify({"error": "Please select a valid choice"}), 400

    name = session.get("name", "Player")

    game = Game(name)

    result = game.play_round(data["choice"])

    if result is None:
        return jsonify({"error": "Invalid choice"}), 400

    if "human_score" not in session:
        session["human_score"] = 0
        session["computer_score"] = 0
        session["draws"] = 0

    if result["winner"] == name:
        session["human_score"] += 1

    elif result["winner"] == "Computer":
        session["computer_score"] += 1

    else:
        session["draws"] += 1

    session.modified = True

    result["human_score"] = session["human_score"]
    result["computer_score"] = session["computer_score"]
    result["draws"] = session["draws"]

    return jsonify(result)


@app.route("/reset", methods=["POST"])
def reset():

    session["human_score"] = 0
    session["computer_score"] = 0
    session["draws"] = 0

    return jsonify({"message": "Game reset successfully"})


@app.route("/set_name", methods=["POST"])
def set_name():

    data = request.get_json()

    name = data.get("name", "").strip() if data else ""

    if not name or len(name) > 20:
        return jsonify({"error": "Enter a name between 1 and 20 characters"}), 400

    session["name"] = name

    return jsonify({"message": "Name updated", "name": name})


if __name__ == "__main__":
    app.run(debug=True)
