import {add,subtract,multiply,divide} from './math.js';

window.calculate = function() {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;
  let op = document.getElementById("operator").value;
  
  //convert to number
  n1 = Number(n1);
  n2 = Number(n2);

  let result;

  //validation
  if (!n1 || !n2){
    result = "Enter Valid numbers";
} else {

    switch (op)  {
        case "+":
            result = add(n1, n2);
            break

        case "-":
            result = subtract(n1, n2);
            break
        
        case "*":
            result = multiply(n1, n2);
            break
        
        case "/":
            result = divide(n1, n2);
            break;

        default:
            result = "Invalid Operator"
        }
}

document.getElementById("result").innerText = "Result: " + result;

};