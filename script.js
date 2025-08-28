// setteing game name

let gameName = "Guess game Word"
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = gameName + " created by shihab template from elzero web school";
let msg = document.querySelector(".massege")
// setting option

let numberofTries = 6;
let numberofLetter = 6;
let currentTry = 1;

// word To  guess 
let guessWord = ""
let words = ["Update","Delete","Branch","School","Elzero"]

guessWord = words[Math.floor(Math.random() * words.length)].toLowerCase();
console.log(guessWord);


function genrateinput(){
   const inputContainer = document.querySelector(".inputs");
   for(let i = 1; i <= numberofTries; i++){
      const tryDiv = document.createElement("div")
      tryDiv.classList.add('try-'+i);
      tryDiv.innerHTML = '<span>Try '+i+'</span>';
    
      if(i != 1) tryDiv.classList.add('disable-inputs')

      for(let j = 1; j <= numberofLetter; j++){
        const input = document.createElement("input");
        input.type = "text";
        input.id = 'guess-'+i+'-letter-'+j;
        input.setAttribute("maxlength", "1");
        tryDiv.appendChild(input);
      }

      inputContainer.appendChild(tryDiv)
   }

   inputContainer.children[0].children[1].focus()
  //  console.log(inputContainer.children[0].children[1]);
  
  // Disable ALL inputs 

  const inputDisableDiv = document.querySelectorAll(".disable-inputs input")
  inputDisableDiv.forEach((input) => {
    input.disable = true;
  });
  
  const inputs = document.querySelectorAll("input")
  inputs.forEach((input) => {
     input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
     }) 
     
})
}

const guessbutton = document.querySelector(".check")
guessbutton.addEventListener("click", handelguess)

function handelguess(){
   let success = true;
   for(let i = 1; i <= numberofLetter; i++){
      const inputfield = document.querySelector("#guess-"+currentTry+"-letter-"+i);
      let letter = inputfield.value.toLowerCase();
      let acctualLetter = guessWord[i-1].toLowerCase();
      if(letter == acctualLetter){
         inputfield.classList.add("yes-in-place")
   }else if(guessWord.includes(letter)){
         inputfield.classList.add("yes-not-in-place")
         success = false;
      }else{
         inputfield.classList.add("no")
         success = false;
      }
      console.log(success);
      
      if(success === true){
         msg.innerHTML = "You Win!"
        }else{
            msg.innerHTML = "Try Again!"
        }
}
}

window.onload = function () {
    genrateinput();
}