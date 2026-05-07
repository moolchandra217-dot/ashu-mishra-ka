const ruka1 = document.getElementsByClassName("ruka1")[0];
const ruka2 = document.getElementsByClassName("ruka2")[0];
const header = document.querySelector("header")
const chaua=document.querySelector(".chaua")

// 2. Use 'let' so the number can increase
let i = 0;
let j=0;

// Changed to 50ms for smoother mov


setInterval(function () {
   
    // 3. Update the 'left' style property
    ruka1.style.left = i + "px";
    ruka2.style.left = i + 2000 + "px";
    
    i = i - 0.5;
}, 7);
 setInterval(function(){
        i=0
    },28000)
setInterval(function(){
    chaua.style.right=j+1700+"px"
    j=j-0.5;
},4)
setInterval(function(){
    j=0
},4700)