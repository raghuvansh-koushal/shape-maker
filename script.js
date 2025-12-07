const Input = document.querySelector("#input");
const button = document.querySelector("#button");
const boxCont = document.querySelector(".boxCont");
const shape = document.querySelector("#shape");
const color = document.querySelector("#color");

button.addEventListener("click" , function(){
    boxCont.innerHTML = "";
    console.log("click");
    const value = Input.value;
    console.log(value);
    for(let i=1 ; i<=value ; i++){
        let box = document.createElement("div");
        box.classList.add(shape.value);
        box.style.backgroundColor = color.value;
        boxCont.appendChild(box);
    }
})