//! rock paper scissors game

let h1 = document.getElementById("heading");

function startGame() {
    let user = prompt("Enter your choice: rock, paper, scissors" + " or give a challenge to me by typing 'i am challenge you'");

    // validation
    if (user === null) {
        return alert("please enter a valid choice");
    } else if (user >= 0) {
        return alert("please enter a valid choice");
    } else if (
        user !== "rock" &&
        user !== "paper" &&
        user !== "scissors" &&
        user !== "i am challenge you"
    ) {
        return alert("please enter a valid choice");
    }


    let random = Math.floor(Math.random() * 3);
    let computer = ["rock", "paper", "scissors"][random];

    let result = "";

    if (user === computer) {
        result = "draw";
    } else if (user === "rock" && computer === "scissors") {
        result = "you are win";
    } else if (user === "paper" && computer === "rock") {
        result = "you are win";
    } else if (user === "scissors" && computer === "paper") {
        result = "you are win";
    } else {
        result = "computer win";
    }


if (user === "i am challenge you") {
        h1.innerText = "challenge accepted";
        return;
    } else {
        h1.innerText = result;
    }
    if (result === "you are win") {
        alert("i agree, i am lose");
    } else if (result === "draw") {
        alert("one more time");
    } else if (result === "computer win") {
        alert("you are loser");
    }   

    return;

    
}
