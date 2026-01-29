document.querySelector('form').addEventListener('submit', (izhar) =>{
    izhar.preventDefault()
    let Fname = document.querySelector('#Fname').value;
    let Lname = document.querySelector('#Lname').value;
    let Semail = document.querySelector('#Semail').value;
    let Spassword = document.querySelector('#Spassword').value;
    let Cpassword = document.querySelector('#Cpassword').value;
    // console.log(Fname, Lname, Semail, Spassword, Cpassword)

   

  



    if(Fname == ''){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "please enter your first name",

});
return;
    }
    else if(Lname == ''){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "please enter your last name",

});
return;
    }
     else if(Semail == ''){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "please enter your email",

});
return;
    }
     else if(Spassword == ''){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "please enter your password",

});
return;
    }
    else  if(Cpassword == ''){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "please enter your confirm password",

});
return;
    }

    else if(!Semail.includes('@')){
        alert('please enter correct email')
        return;
    }
    else if(Spassword != Cpassword){
         Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Password verification failed",

});
    }
    else if (Spassword.length < 8) {
    Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Password must be at least 8 characters ",
    });
    return;
}
    










     let formDataArray = [];
    formDataArray.push(Fname, Lname, Semail, Spassword, Cpassword )
    // console.log(formDataArray)

   let emailAlreadyExists = false;

        let getData = localStorage.getItem('formData');
let convert_getData_array = JSON.parse(getData) || [];

for(i = 0; i < convert_getData_array.length; i++){
if(convert_getData_array[i] === Semail){
    emailAlreadyExists = true;
    break;
}

}
if(emailAlreadyExists){
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Account already exists! please login",
    });
    return;
}
else{
  convert_getData_array.push(...formDataArray)
console.log(convert_getData_array)
let convert_getData_string = JSON.stringify(convert_getData_array)
console.log(convert_getData_string)
localStorage.setItem('formData', convert_getData_string);
window.location.href= '../login_file/login.html'
}
  









 
})



