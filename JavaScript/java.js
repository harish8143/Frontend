//This is using an Array
let myArray=['Harish','Asshu','Aravind','princy']
myArray.push('vedansh')



//This is using an object
console.log(myArray)
let obj={
    name:"Harish",
    Age:24,
    tech:'Java'
}
console.log(obj.tech)



//This is using Conditional Statement
let bool=5<6;
if(bool){
    console.log("This is True..!")
}
else{
    console.log("This is False..!")
}



//This is using for loop
let i=1;
for(i=1;i<=10;i++){
    console.log("Hello"+" " +"My Name"+"is"+" "+"Stambam Harish"+" "+i)
}



//This is using Switch
let day="1";

switch(day){
    case 'Monday':
            console.log("7am")
            break;
    case 'Tuesday':
            console.log("8am")
            break;
    case 'Wedenesday':
            console.log("9am")
            break;
    case 'Thursday':
            console.log("8am")
            break;
    case 'Friday':
            console.log("9am")
            break;
    case 'Saturday':
            console.log("10am") 
            break;
    case 'Sunday':
            console.log("11am")
            break;
    default:console.log("Please check...!")       

}
console.log("This is About using Switch Statement...!")




//This is using Function()
function greet(){
    console.log("Hello World..!")
}
greet()


function luffy(num1,num2){
    return num1+num2;
}
let result=luffy(3,4)
console.log(result)



//This is for converting the variables
let num="5";
console.log(typeof (num))
let num1=Boolean["Harish"]
console.log(typeof (num1))



//This is for fixed data.We cant change the value
let radius=5;
let pi=3.14;
let area;

radius=6;

area=pi*radius*radius
console.log(area)


//This is using Function()
function naruto(user){
    return `Hello ${user}!!`
}
let user='Harish'
let Result=naruto(user)
console.log(Result)