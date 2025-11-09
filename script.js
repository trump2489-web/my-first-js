const moneyElement = document.getElementById("money");
moneyElement.textContent = "Money 0" ;

const buttonElement = document.getElementById("button")


function onClick() {
  alert("hello") 
}

buttonElement.addEventListener("click",onClick)



let number = 0

const addElement = document.getElementById("add")

function onAdd() {
  const numberElement = document.getElementById("number");
  number = number + 1
  numberElement.textContent = number;

}
  
addElement.addEventListener("click", onAdd)

