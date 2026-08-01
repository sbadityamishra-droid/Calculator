const display = document.querySelector(".display");

let expression = "";

document.querySelectorAll(".inp").forEach((button) => {
    button.addEventListener("click", () => {
        const data = button.dataset.valueId;
        add(data);
    })
})

document.querySelector(".clear").addEventListener("click", () => {
    expression = "";
    display.textContent = "0";
});

document.querySelector(".answer").addEventListener("click", () => {
    try {
        let result = eval(expression);
        display.textContent = result;
        expression = result.toString();
    } catch {
        display.textContent = "Error";
        expression = "";
    }
});

function add(value) {
    expression += value;
    display.textContent = expression;
}

const button = document.querySelector('.buttons');
button.addEventListener('click', () => {
    const audio = new Audio('clicksound.mp3');
    audio.play()
});