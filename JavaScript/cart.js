let changingValue=document.querySelector(".value")
let incBtn=document.querySelector(".increment")
let resBtn=document.querySelector(".reset")
let decBtn=document.querySelector(".decrease")

function adding(){
    let oldValue=changingValue.innerText
    let latestValue=parseInt(oldValue) + 1
    changingValue.innerText=latestValue


    if(latestValue > 0){
        changingValue.style.color="green"
    }
    else if(changingValue < 0){
        changingValue.style.color="red"
    }
    else{
        changingValue.style.color="black"
    }

}
function decrement(){
    let oldValue=changingValue.innerText
    let latestValue=parseInt(oldValue) - 1
    changingValue.innerText=latestValue

    if(latestValue > 0){
        changingValue.style.color="green"
    }
    else if(latestValue < 0){
        changingValue.style.color="red"
    }
    else{
        changingValue.style.color="black"
    }
}
function reset(){
    let finalValue=0
    changingValue.innerText=finalValue
    changingValue.style.color="yellow"
}
