const display = document.querySelector(".display");

let expression = "";

// Numbers
document.querySelector(".zero").addEventListener("click", () => add("0"));
document.querySelector(".one").addEventListener("click", () => add("1"));
document.querySelector(".two").addEventListener("click", () => add("2"));
document.querySelector(".three").addEventListener("click", () => add("3"));
document.querySelector(".four").addEventListener("click", () => add("4"));
document.querySelector(".five").addEventListener("click", () => add("5"));
document.querySelector(".six").addEventListener("click", () => add("6"));
document.querySelector(".seven").addEventListener("click", () => add("7"));
document.querySelector(".eight").addEventListener("click", () => add("8"));
document.querySelector(".nine").addEventListener("click", () => add("9"));

// Operators
document.querySelector(".addition").addEventListener("click", () => add("+"));
document.querySelector(".substraction").addEventListener("click", () => add("-"));
document.querySelector(".product").addEventListener("click", () => add("*"));
document.querySelector(".divide").addEventListener("click", () => add("/"));

// Clear
document.querySelector(".clear").addEventListener("click", () => {
    expression = "";
    display.textContent = "0";
});

// Equals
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
// audio
const button = document.querySelector('.buttons');
button.addEventListener('click', () => {
    const audio = new Audio('clicksound.mp3');
    audio.play()
});