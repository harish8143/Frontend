let lightOn=document.querySelector(".bulb-on")
let eyesOpen=document.querySelector(".cat-img")
let content=document.querySelector(".heading")
let offSwitch=document.querySelector(".off-btn")
let onSwitch=document.querySelector(".on-btn")

function offFunction(){
lightOn.src="https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png"
eyesOpen.src="https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png"
let oldValue=content.innerText
content.innerText="switchedOff"
offSwitch.style.backgroundColor="grey"
onSwitch.style.backgroundColor="green"

}
function onFunction(){
lightOn.src="https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png"
eyesOpen.src="https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/cat-img.png"
let oldValue=content.innerText
let latestValue="sitchedOn"
content.innerText=latestValue
offSwitch.style.backgroundColor="red"
onSwitch.style.backgroundColor="grey"
}