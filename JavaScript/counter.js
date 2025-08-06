let counterValue=document.getElementById("value")
function onIncrement(){
    let oldValue=counterValue.innerText
    let latestValue=parseInt(oldValue)+1
    counterValue.innerText=latestValue

    if(latestValue > 0){
        counterValue.style.color="green"
    }
    else if(latestValue < 0){
        counterValue.style.color="red"
    }
    else{
        counterValue.style.color="black"
    }
}
function onDecrement(){
    let oldValue=counterValue.innerText
    let latestValue=parseInt(oldValue)-1
    counterValue.innerText=latestValue

    if(latestValue > 0){
        counterValue.style.color="green"
    }
    else if(latestValue < 0){
        counterValue.style.color="red"
    }
    else{
        counterValue.style.color="black"
    }
}
function onReset(){
    let finalValue=0
    counterValue.innerText=finalValue
    counterValue.style.color="black"
}
