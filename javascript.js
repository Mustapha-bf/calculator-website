var out = document.getElementById('output');
let isCalc = false;
function appendToDisplay(input) {
    if (isCalc){
        out.innerText = input;
        isCalc = false;
    }
    else
        output.innerText += input;
}

function calculateResult() {
    let expression = output.innerText;
    expression = expression.replace(/\^/g, '**');
    expression = expression.replace(/\x/g, '*');
    try {
        output.innerText = eval(expression);
        isCalc = true;
    } catch (e) {
        output.innerText = 'Error';
        isCalc = true;
    }
}

function Reset() {
    out.innerText = "";
    isCalc = false;
}