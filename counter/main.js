function count_clicks(){
    let button = document.querySelector("#count");
    button.innerText = parseInt(button.innerText) + 1;
}


document
    .querySelector("#count")
    .addEventListener('click', count_clicks);