let a = document.createElement("button");
a.textContent = "A";
document.body.appendChild(a);

let b = document.createElement("button");
b.textContent = "B";
document.body.appendChild(b);

let c = document.createElement("button");
c.textContent = "C";
document.body.appendChild(c);

function processChoice(userInput) {
  let text = "Processed value: ";

  if (userInput == "A") {
    return `${text} 1`
  }
  if (userInput == "B") {
    return `${text} 2`
  }
  if (userInput == "C") {
    return `${text} 3`
  }
  else return;
}

let firstLine = document.createElement("div");
document.body.appendChild(firstLine);
let secondLine = document.createElement("div");
document.body.appendChild(secondLine);

function handleClick(userInput) {
  let anotherThing = processChoice(userInput);
  secondLine.textContent = anotherThing;

  if (userInput == "A") {
    firstLine.textContent = `You clicked: ${userInput}`
  }
  if (userInput == "B") {
    firstLine.textContent = `You clicked: ${userInput}`
  }
  if (userInput == "C") {
    firstLine.textContent = `You clicked: ${userInput}`
  }
}

a.addEventListener('click', () => handleClick("A"));
b.addEventListener('click', () => handleClick("B"));
c.addEventListener('click', () => handleClick("C"));