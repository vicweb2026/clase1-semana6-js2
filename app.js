const boton = document.getElementById("btn");
const titulo =document.getElementById("titulo")

boton.addEventListener("click", function(){
  titulo.textContent = "¡Hiciste click! 🎉🎉🎉";
  document.body.style.backgroundColor = "lightblue";
})