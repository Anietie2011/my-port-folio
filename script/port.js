//for the animation
const changingDiv = document.querySelector('.change-text');
let textToChange= ['UI & UX Designer','Front End Developer' ,'Graphic Designer', 'Student' ];

let I = 1;

function myFunction() {
  if (I < textToChange.length) {
    changingDiv.innerHTML = textToChange[I];
    I++;
  } 
  else {  
    I = 0;
    changingDiv.innerHTML = textToChange[I];
    I++;
  }
}

myFunction();
setInterval(myFunction,5000);



//for navication

let sidemenu = document.getElementById('sidemenu');

function openMenu(){
  sidemenu.style.right = "0";
}
function closeMenu(){
  sidemenu.style.right = "-250px";
}