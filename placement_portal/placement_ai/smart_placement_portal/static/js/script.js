document.querySelector("form").addEventListener("submit", function(e){

let password = document.querySelector("input[name='password']").value;
let confirm = document.querySelector("input[name='confirm_password']").value;

if(confirm && password !== confirm){

alert("Passwords do not match!");
e.preventDefault();

}

});