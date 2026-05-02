function rock_paper_scissors(player) {
    let options = ['rock', 'paper', 'scissors'];

    let computer = options[Math.floor(Math.random() * options.length)];

    return {'player': player, 'computer': computer};
}

function win_or_lose(player, computer){
    let text = (`You chose ${player} and computer chose ${computer}. <br>`)
    let resultClass = '';

    if (player === computer) {
        text += 'You draw! Try Again.' ;
        resultClass = 'draw';
    } 
    
    else if (player === 'rock' && computer === 'scissors'){
        text += `You win! ${player} smashes ${computer}.`;
        resultClass = 'win';
    } 
    
    else if (player === 'rock' && computer === 'paper') {
        text += `You lose! ${computer} covers ${player}. Try Again.`;
        resultClass = 'lose';
    } 
    
    else if (player === 'paper' && computer === 'rock') {
        text += `You win! ${player} covers ${computer}.`;
        resultClass = 'win';
    } 
    
    else if (player === 'paper' && computer === 'scissors') {
        text += `You lose. ${computer} cuts ${player}. Try Again.`;
        resultClass = 'lose';
    } 
    
    else if (player === 'scissors' && computer === 'paper'){
        text += `You win! ${player} cuts ${computer}!`;
        resultClass = 'win';
    } 
    
    else {
        text += 'You lose.';
        resultClass = 'lose';
    }

    return { text: text, className: resultClass };
}

function play(playerChoice) {
    let choices = rock_paper_scissors(playerChoice);
    let result = win_or_lose(choices.player, choices.computer);

    let output = document.getElementById('output');
    output.innerHTML = result.text;
    output.className = result.className;
}