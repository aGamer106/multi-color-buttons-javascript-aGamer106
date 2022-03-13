function changeButtonBackround(){

    let button = document.querySelector("#change-color");

    if (!!button.getAttribute("class")) button.removeAttribute("class");
    else button.setAttribute("class", 'background-red');
}


document
    .querySelector("button")
    .addEventListener('click', changeButtonBackround);