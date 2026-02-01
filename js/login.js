import { fetchGet } from "./fetch.js";
const btnLogin = document.getElementById('btnLogin');
btnLogin.addEventListener('click',()=>{
    const userEmail = document.getElementById('email').value
    const userPassword = document.getElementById('password').value
    login(userEmail,userPassword);
    
})

function login(email,pass){
fetchGet('users')
.then(result => {
    result.forEach(element => {
        if(element.email == email && element.password == pass){
            sessionStorage.setItem('id',element.id);
            sessionStorage.setItem('name',element.name);
            Swal.fire({
            icon: 'success',
            title: '¡Bienvenido',
            text:`hola ${element.name}` ,
            confirmButtonColor: '#4A90E2'
        });
        window.location.assign('home.html');
        return;
            
        }else{
            alert('no login')
        }
    });
});

}




