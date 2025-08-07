const answer = document.querySelector("#answer")
answer.classList = []
const button = document.querySelector("#btn")

const array = [
    "It is certain",
    "It is decideedly so",
    "Without a doubt",
    "Yes definitely",
    "Yes may rely on it",
    "As I see, yes",
    "Most likely",
    "Outlook good",
    "Yes",
    "Signs points to yes",
    "Reply hezy, try again",
    "Ask again later",
    "Better not tell you now",
    "Cannot predict now",
    "Concentrate and ask again",
    "Don't count on it",
    "My reply is no",
    "My sourses say no",
    "Outlook not so good",
    "Very doubtfull"
]

function answerBox() {
    let x = Math.round(Math.random() * (array.length-1))
    answer.innerText = array[x]

}
button.addEventListener("click", answerBox)