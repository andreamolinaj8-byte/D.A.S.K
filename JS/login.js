const usuarios = { 
    Kevin: "1234",
    Danni: "Samuel",
    Andrea: "Osito panda",
    Sergio: "Pascal"

}

const formLogin = document.getElementById("LOGIN")

if(formLogin){

formLogin.addEventListener("submit", function(e){
    e.preventDefault();

const usuario = document.getElementById("login").value

const contraseña = document.getElementById("Contraseña").value

if(usuarios[usuario]===contraseña){

    sessionStorage.setItem("usuario", usuario)

    window.location.href="index.html"

}
else{
    const mensaje = document.getElementById("mensaje")
    mensaje.textContent = "Usuario o contraseña incorrectas, intente de nuevo"
    }

});
}

const usuarioActivo = sessionStorage.getItem("usuario");
const textoUsuario = document.getElementById("usuarioActivo");

if(usuarioActivo && textoUsuario){
    textoUsuario.textContent = "Hola, " + usuarioActivo;
}