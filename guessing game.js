let randomNumber = Math.floor(Math.random() * 10) + 1;

let guess = 5; // example guess

if(guess === randomNumber){
    console.log("Correct Guess!");
} else {
    console.log("Wrong Guess. Number was", randomNumber);
}