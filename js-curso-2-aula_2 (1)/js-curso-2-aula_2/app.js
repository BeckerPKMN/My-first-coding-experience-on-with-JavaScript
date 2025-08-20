let listOfPickedNumbers = [];
let limitNumber = 10;
let secretNumber = generateRandomNumber();
let attempts = 1;

function showTextOnScreen(tag, text) {
    let camp = document.querySelector(tag);
    camp.innerHTML = text;
    responsiveVoice.speak(text, "Brazilian Portuguese Female")
}

function showStartingMessage(){
    showTextOnScreen('h1', 'Secret Number Game');
    showTextOnScreen('p', 'Choose a number between 1 and 10', {rate:1.2});
}

showStartingMessage();

function checkGuess() {
    let guess = document.querySelector('input').value;
    
    if(guess == secretNumber){
        showTextOnScreen("h1", "Correct!");
        let wordAttempt = attempts > 1 ? "attempts" : "attempt";
        let messageAttempts = `You discovered the secret number, with ${attempts} ${wordAttempt}!`;
        showTextOnScreen("p", messageAttempts);
        document.getElementById("reset").removeAttribute("disabled");
    }
    else{
        if(guess > secretNumber){
            showTextOnScreen("p", "The secret number is smaller.");
        }
        else{
            showTextOnScreen("p", "The secret number is bigger.");
        }
        attempts++;
        clearCamp()
    }
}

function generateRandomNumber() {
    let chosenNumber = parseInt(Math.random() * limitNumber + 1);
    let listElementQuantity = listOfPickedNumbers.length;

if(listElementQuantity == limitNumber){
    listOfPickedNumbers = [];
}

    if(listOfPickedNumbers.includes(chosenNumber)){
        return generateRandomNumber();
    }
    else{
        listOfPickedNumbers.push(chosenNumber);
        console.log(listOfPickedNumbers);
        return chosenNumber;
    }
}

function clearCamp(){
    guess = document.querySelector("input");
    guess.value = " ";
}

function resetGame(){
    secretNumber = generateRandomNumber();
    clearCamp();
    attempts = 1;
    showStartingMessage();
    document.getElementById("reset").setAttribute("disabled", true);
}










