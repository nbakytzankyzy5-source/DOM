let message = document.getElementById("message");
message.textContent = "Добро пожаловать в JavaScript!";

let box = document.querySelectorAll(".boxx");
box.forEach (box => {
    box.style.backgroundColor = 'green';
})

let text = document.querySelector("#text");
text.textContent = "Это текстовый элемент, который был изменен с помощью JavaScript.";

let block = document.querySelectorAll(".box");
block.forEach(block => {
    block.style.font= "bold 16px Arial";
})

let hightlight = document.querySelectorAll(".highlight");
hightlight.forEach(paragraph => {
    paragraph.style.color = 'red';
})