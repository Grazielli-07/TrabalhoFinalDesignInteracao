document.addEventListener("DOMContentLoaded", ()=>{
document.getElementById("traduzir").onclick = async ()=>{
let texto = document.getElementById("texto").value;

if(texto.trim()==""){
alert("Digite algo");
return;
}

try{
const resposta = await fetch(
`https://api.mymemory.translated.net/get?q=${texto}&langpair=en|pt-BR`
);

if(!resposta.ok){
throw new Error();
}

const dados = await resposta.json();
document.getElementById("resultado").innerHTML=`
<p>
${dados.responseData.translatedText}
</p>
`;

}
catch{
document.getElementById("resultado").innerHTML=`
<p>
Erro ao traduzir.
</p>
`;
}
};
});

