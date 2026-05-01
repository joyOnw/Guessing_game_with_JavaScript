function rock_paper_scissors() {
    let player = prompt('Enter your choice: rock, paper, scissors: ').toLowerCase();

    let options = ['rock', 'paper', 'scissors'];

    let computer = options[Math.floor(Math.random() * options.length)];

    return {'player': player, 'computer': computer};

}

function win_or_lose(player, computer){
    let text = (`You chose ${player} and computer chose ${computer}. <br>`)
    let resultClass = '';

    if (player === computer) {
        text += 'You draw!';
        resultClass = 'draw';
    } else if (player === 'Rock' && computer === 'Scissors'){
        text += `You win! ${player} smashes ${computer}.`;
        resultClass = 'win';
    } else if (player === 'Rock' && computer === 'Paper') {
        text += `You lose! ${computer} covers ${player}.`;
        resultClass = 'lose';
    } else if (player === 'Paper' && computer === 'Rock') {
        text += `You win! ${player} covers ${computer}.`;
        resultClass = 'win';
    } else if (player === 'Paper' && computer === 'Scissors') {
        text += `You lose. ${computer} cuts ${player}.`;
        resultClass = 'lose';
    } else if (player === 'Scissors' && computer === 'Paper'){
        text += `Yayy, you win!! ${player} cuts ${player}!`;
        resultClass = 'win';
    } else {
        text += 'You lose. Rock smashes Scissors.';
        resultClass = 'lose';
    }

    return { text: text, className: resultClass };
}

function playGame() {
    let choices = rock_paper_scissors();
    let result = win_or_lose(choices.player, choices.computer);

    let output = document.getElementById('output');
    output.innerHTML = result.text;
    output.className = result.className;
}