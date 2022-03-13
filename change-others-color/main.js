function changeBackground(){
    document
        .querySelector("span")
        .setAttribute("class", "background-red")
}






document
    .querySelector("button")
    .addEventListener('click', changeBackground);