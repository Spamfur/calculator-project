function add (a,b){
    return a + b;
}

function subtract (a,b){
    return a - b;
}

function multiply (a,b){
    return a * b;
}

function divide(a,b){
    return a / b;
}

function operate(firstNumber, operator, secondNumber){
    switch(operator){
        case '+':
            return add(firstNumber,secondNumber);
        case '-':
            return subtract(firstNumber,secondNumber);
        case '*':
            return multiply(firstNumber,secondNumber);
        case '/':
            return divide(firstNumber,secondNumber);
    }
}

let firstNumber;
let operator;
let secondNumber;

let display = document.querySelector(".calc-display");
let numberBtn = document.querySelectorAll(".number");
let operatorBtn = document.querySelectorAll(".operator");
let clearBtn = document.querySelector(".clear");
let equalBtn = document.querySelector(".equal");

function updateFirstNumber(number){
    number = +parseFloat(number).toFixed(2);
    let numberString = number + '';
    console.log(numberString);
    display.textContent += numberString;
}

function updateOperator(operatorInput){
    operator = operatorInput;
    display.textContent += ` ${operator} `;
}

function seperateTwoNumbers(string){
    const twoNumbers = string.split(" ");
    console.log(twoNumbers);
    firstNumber = parseFloat(twoNumbers[0]);
    secondNumber = parseFloat(twoNumbers[2]);
    firstNumber = +firstNumber.toFixed(2);
    secondNumber = +secondNumber.toFixed(2);
}

function parseAndDisplayResult(){
    seperateTwoNumbers(display.textContent);
    if(Number.isNaN(firstNumber) || Number.isNaN(secondNumber)){
        
        display.textContent = "ERROR: Invalid operation";
    } else if(secondNumber === 0 && operator === '/'){
        display.textContent = "ERROR: Cannot divide by zero";
    }else {
        let result = +parseFloat(operate(firstNumber,operator,secondNumber)).toFixed(2);
        result = result + '';     
        display.textContent = result;
        console.log(`First number: ${firstNumber} Second number: ${secondNumber}`);  
    }
}

let hasOperator = false;
let equalPressed = false;
numberBtn.forEach((btn) => btn.addEventListener('click', (e) => {
    if(equalPressed){
        display.textContent = "";
        equalPressed = false;
    }
    updateFirstNumber(e.target.textContent);
}))

operatorBtn.forEach((btn) => btn.addEventListener('click', (e) => {
    if(!hasOperator){
        updateOperator(e.target.textContent);
        hasOperator = true;
    } else{
    parseAndDisplayResult();
    updateOperator(e.target.textContent);
    }
    
}))

clearBtn.addEventListener('click', () => {
    display.textContent = "";
    hasOperator = false;
})

equalBtn.addEventListener('click',() => {
    parseAndDisplayResult();
    hasOperator = false; 
    equalPressed = true;
})



