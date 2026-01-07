//calculation program

const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function ClearDisplay(){
    display.value="";
}

function Calculate(){
    try{
    display.value = eval(display.value);
}
    catch(error){

        display.value = "Error";
    }

}

 document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        Calculate();
    }
});
