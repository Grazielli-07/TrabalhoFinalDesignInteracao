document.addEventListener("DOMContentLoaded", () => {
const texto = document.getElementById("texto");
const corTexto = document.getElementById("corTexto");
const corFundo = document.getElementById("corFundo");
const tamanho = document.getElementById("tamanho");
const imagem = document.getElementById("imagem");

const textoCartao = document.getElementById("textoCartao");
const cartao = document.getElementById("cartao");
const imgCartao = document.getElementById("imgCartao");

texto.addEventListener("input", () => {
    textoCartao.textContent = texto.value;
});

corTexto.addEventListener("input", () =>{
    textoCartao.style.color = corTexto.value;
});
corFundo.addEventListener("input", () => {
    cartao.style.backgroundColor = corFundo.value;
});
tamanho.addEventListener("input", () => {
    textoCartao.style.fontSize = tamanho.value + "px";
});

imagem.addEventListener("change", () => {
  const file = imagem.files[0];

  if (file && file.type.startsWith("image/")) {
    const reader = new FileReader();

    reader.onload = function(e) {
      imgCartao.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }
});

});

