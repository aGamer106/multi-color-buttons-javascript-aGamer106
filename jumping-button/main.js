function flip_flop() {

    let button = document.getElementById("flip-flop");

    if(button.innerText === 'Go Right!'){
        button.innerText = 'Go Left!';
        button.setAttribute("class", "right-button")
    }
    else {
        button.innerText = 'Go Right!';
        button.removeAttribute("class");
    }

}


document
    .querySelector("#flip-flop")
    .addEventListener('click', flip_flop);

