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
let decimalBtn = document.querySelector(".decimal");
let backspaceBtn = document.querySelector(".backspace");

function updateFirstNumber(number){
    number = +parseFloat(number).toFixed(2);
    let numberString = number + '';
    console.log(numberString);
    display.textContent += numberString;
}

function updateOperator(operatorInput){
    if(!display.textContent.includes("ERROR:")){
    operator = operatorInput;
    display.textContent += ` ${operator} `;
    }
}

function seperateTwoNumbers(string){
    const twoNumbers = string.split(" ");
    console.log(twoNumbers);
    firstNumber = +parseFloat(twoNumbers[0]).toFixed(2);
    secondNumber = +parseFloat(twoNumbers[2]).toFixed(2);
}

function disableButtons(){
    numberBtn.forEach((btn) => btn.disabled = true);
    operatorBtn.forEach((btn) => btn.disabled = true);
    equalBtn.disabled = true;
    decimalBtn.disabled = true;
    backspaceBtn.disabled = true;
}

function enableButtons(){
    numberBtn.forEach((btn) => btn.disabled = false);
    operatorBtn.forEach((btn) => btn.disabled = false);
    equalBtn.disabled = false;
    decimalBtn.disabled = false;
    backspaceBtn.disabled = false;
}

function clearData(){
    firstNumber = undefined;
    operator = "";
    secondNumber = undefined;
}

function parseAndDisplayResult(){
    seperateTwoNumbers(display.textContent);
    if(Number.isNaN(firstNumber) || Number.isNaN(secondNumber)){ 
        document.getElementById("display").style.fontSize = "25px";     
        display.textContent = "ERROR: Invalid operation";
        disableButtons();

        
    } else if(secondNumber === 0 && operator === '/'){ 
        document.getElementById("display").style.fontSize = "25px"; 
        disableButtons();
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
    backspaceBtn.disabled = false;
    if(equalPressed){
        display.textContent = "";
        equalPressed = false;
    }
    updateFirstNumber(e.target.textContent);
}))

operatorBtn.forEach((btn) => btn.addEventListener('click', (e) => {
    backspaceBtn.disabled = true;
    if(!hasOperator && equalPressed === false){
        updateOperator(e.target.textContent);
        hasOperator = true; 
    } else if(equalPressed === true){
        display.textContent = "";
        operator = "";
        equalPressed = false;
    }else{
    parseAndDisplayResult();
    updateOperator(e.target.textContent);
    }
    
}))

clearBtn.addEventListener('click', () => {
    document.getElementById("display").style.fontSize = "50px"; 
    enableButtons();
    display.textContent = "";
    clearData();
    hasOperator = false;
})

equalBtn.addEventListener('click',() => {
    parseAndDisplayResult();
    hasOperator = false; 
    equalPressed = true;
})

decimalBtn.addEventListener('click',(e) => {
    if(!display.textContent.includes(".") && display.textContent != ""){
        display.textContent += ".";
        decimalBtn.disabled = true;
    }
})

backspaceBtn.addEventListener('click',(e) => {
    if(display.textContent != "" && equalPressed == false && display.textContent.slice(-1) != " "){
    display.textContent = display.textContent.slice(0,-1);
    }
})

