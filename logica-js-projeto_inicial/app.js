alert("Welcome to the Secret Number Game");
let maxNumber = prompt("Choose the highest possible number:");
let secretNumber = parseInt(Math.random() *maxNumber + 1) ;
console.log(secretNumber);
let guess;
let attempts = 1;

while(secretNumber != guess){
    guess = prompt(`Choose a number between 1 and ${maxNumber}`);
    if (secretNumber == guess){
    break;
}
    else {
        if (secretNumber > guess){
            alert(`The secret numer is bigger than ${guess}`);
        }
        if (secretNumber < guess){
            alert(`The secret numer is smaller than ${guess}`);
        }
        attempts++;
    }
}
let wordAttempt = attempts > 1 ? "attempts" : "attempt";

alert(`That's it, you discovered the secret number ${secretNumber} with ${attempts} ${wordAttempt}.`);