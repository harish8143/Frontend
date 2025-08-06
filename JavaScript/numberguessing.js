let userInput=document.querySelector(".user-input")
        let innerDes=document.querySelector(".description")
        let subBtn=document.querySelector("button")
       
        let randomNumber=Math.ceil(Math.random() * 100)
        console.log(randomNumber)
        // checkBtn.onClick=function(){
        //     alert("Warning")
        // }
        function checkBtn(){
            let gussedNumber = parseInt(userInput.value) 
           if(gussedNumber > randomNumber){
            innerDes.innerText="This is Too High..!"
            innerDes.style.color="red"
           } 
           else if(gussedNumber < randomNumber){
            innerDes.innerText="This is Too low"
            innerDes.style.color="red"
           }
           else if(gussedNumber === randomNumber){
            innerDes.innerText="Congratulations you got it...!"
            innerDes.style.color="green"
            innerDes.style.textDecoration="underline"

           }
           else{
            innerDes.innerText="Please Enter a Valid Input...!"
            innerDes.style.color="pink"
           }
            
        }