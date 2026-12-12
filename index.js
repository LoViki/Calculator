//
const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}
function calculate(){
    // console.log(eval(10*5/2));
    // display.value = eval(10+5/2);
    if(display.value != ""){
        try{
            display.value = eval(display.value);
        }
        catch(error){
            display.value = "Error";
        }
    }
    else{
        display.value = ""
    }
}
function clearDisplay(){
    display.value = "";
}