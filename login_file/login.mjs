document.querySelector('form').addEventListener('submit', (logIN) =>{
logIN.preventDefault()

let Lemail = document.querySelector('#Lemail').value;
let Lpassword = document.querySelector('#Lpassword').value;
// console.log(Lemail , Lpassword)

let getData = localStorage.getItem('formData')
console.log(getData)
let convert_getData_array = JSON.parse(getData)
// console.log(convert_getData_array[0])
let AlreadyExists = false;
for (i = 0; i < convert_getData_array.length; i++){
    if(convert_getData_array[i] == Lemail){
 AlreadyExists = true;
}

}

if(AlreadyExists){
    window.location.href = 'https://izharshams.github.io/izhar-portfolio/izharportfolio.html'
}
else{
   Swal.fire({
  icon: "error",
  title: "Oops...",
  text: 'Login failed! email and password do not match our records',

});
}

})