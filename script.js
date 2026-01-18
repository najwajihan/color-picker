document.getElementById("colorInput")
addEventListener("input", function(event){
    let selectedColor = event.target.value

    //update color text
    this.document.getElementById("colorCode").textContent = selectedColor

    //update the background color
    document.getElementById("colorDisplay").style.backgroundColor = selectedColor

})