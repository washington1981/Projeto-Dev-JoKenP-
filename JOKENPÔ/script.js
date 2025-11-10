const result = document.querySelector('.result')
const humanScore = document.querySelector('.your-score span')
const machineScore = document.querySelector('.machine-score span')

let humanScoreNumber = 0
let machineScoreNumber = 0


const playHuman = (humanChoice) => {

    playTheGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = ['pedra', 'papel', 'tesoura']
    const rondomNumber = Math.floor(Math.random() * 3)

    return choices[rondomNumber]
}

const playTheGame = (human, machine) => {

    console.log('Humano :' + human + " Maquina :" + machine)

    if (human === machine) {
        result.innerHTML = " Deu Empate!"
    } else if (
        (human === 'pedra' && machine === 'tesoura') ||
        (human === 'papel' && machine === 'pedra') ||
        (human === 'tesoura' && machine === 'papel')
    ) {

        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber

        result.innerHTML = " Você Venceu!"
    }
    else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = " Alexa Venceu!"

    }
}