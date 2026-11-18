let textarea = document.getElementById("textarea")
let size =30

function UpperCase(){

    textarea.style.textTransform = "Uppercase"

}

function lowerCase(){

    textarea.style.textTransform = "lowerCase"
 
}
function clearAll(){
 
    textarea.value =""

}

function increaseFontSize()  {

    size +=10
    textarea.style.fontsize = size +"px"
}
function decressFontSize(){

    size -=10
}

function yellowColer(){
    textarea.style.color=  "yellow"
}
function greenColer(){
    textarea.style.color=  "green"
}

function blackColer(){
    textarea.style.backgroundColor =  "black"
}
function redColer(){
    textarea.style.backgroundColor =  "red"
}

function center(){
    textarea.style.textAlign =  "center"
}