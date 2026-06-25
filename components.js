class MeuHeader extends HTMLElement {
    constructor() {
    super();
    const template = document.createElement("template");
        template.innerHTML = `
        <style>
            header {
            text-align: center;
            padding: 20px;
            font-family: 'Fredoka', sans-serif;
            font-size: 1.8rem;
            color: white;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            }
            </style>
            <header>
                <h1>Interface Web</h1>
            </header>
        `;
        this.attachShadow({ mode: "open" });
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
}
customElements.define("meu-header", MeuHeader);
class MeuMenu extends HTMLElement {
    constructor() {
        super();
        const template = document.createElement("template");
        template.innerHTML = `
        <style>
            nav {
            display: flex;
            justify-content: center;
            gap: 15px;
            padding: 10px;
            flex-wrap: wrap;
            }
            nav a {
            text-decoration: none;
            color: white;
            background: rgba(255,255,255,0.3);
            padding: 10px 15px;
            border-radius: 20px;
            transition: 0.3s;
            font-family: 'Poppins', sans-serif;
            }
            nav a:hover {
            background: white;
            color: #CDB4BD;
            }
        </style>
            <nav>
            <a href="index.html">Conhecendo a Interface Web</a>
            <a href="editor.html">Primeiro Trabalho</a>
            <a href="prova.html">Segundo Trabalho</a>
            <a href="terceiro.html">Terceiro Trabalho</a>
            </nav>
        `;
        this.attachShadow({ mode: "open" });
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
}
customElements.define("meu-menu", MeuMenu);
class MeuFooter extends HTMLElement {
    constructor() {
        super();
        const template = document.createElement("template");
        template.innerHTML = `
        <style>
            footer {
            text-align: center;
            padding: 15px;
            color: white;
            font-family: 'Poppins', sans-serif;
            }
        </style>
        <footer>
            <p>💻 Desenvolvido por Grazielli Scholante</p>
            <p>ADS - 3º semestre | Interface Web</p>
            <p>© 2026</p>
        </footer>
        `;
        this.attachShadow({ mode: "open" });
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
}
customElements.define("meu-footer", MeuFooter);

class MinhaProva extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.questoes = [];

        this.carregarQuestoes();
       
    }
     async carregarQuestoes() {

    try {

        const resposta = await fetch("questoes.json");

        this.questoes = await resposta.json();

        this.render();

    } catch (erro) {

        console.error("Erro ao carregar questões:", erro);

    }

}
    render() {
        this.shadowRoot.innerHTML = `
        <style>
        * {
        box-sizing: border-box;
        font-family: 'Poppins', sans-serif;
        }
        .prova {
        background: white;
        padding: 25px;
        border-radius: 20px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        max-width: 800px;
        margin: auto;
        }
        h2 {
        text-align: center;
        color: #CDB4DB;
        }
        .questao {
        margin-bottom: 25px;
        padding: 15px;
        border-radius: 15px;
        background: #f8f8f8;
        }
        label {
        display: block;
        margin: 8px 0;
        cursor: pointer;
        }
        button {
        background: #CDB4DB;
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 15px;
        cursor: pointer;
        font-size: 1rem;
        transition: 0.3s;
        }
        button:hover {
        background: #b392c5;
        }
        .resultado {
        margin-top: 20px;
        padding: 15px;
        border-radius: 15px;
        background: #eef;
        }
        </style>
        <div class="prova">
            <h2>Prova Online</h2>
            <form id="formProva">
                ${this.questoes.map((q, index) => `
                <div class="questao">
                <p>
                <strong>
                ${index + 1}. ${q.pergunta}
                </strong>
                </p>
                ${q.alternativas.map((alt, i) => `
                <label>
                <input
                    type="radio"
                    name="questao${index}"
                    value="${i}"
                >
                ${alt}
                </label>
                `).join("")}
                </div>
                `).join("")}
                <button type="submit">
                Corrigir prova
                </button>
            </form>
            <div class="resultado" id="resultado"></div>
        </div>
        `;
        this.configurarEventos();
    }
    configurarEventos() {
        const form = this.shadowRoot.getElementById("formProva");
        const resultado = this.shadowRoot.getElementById("resultado");
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            let nota = 0;
            let respostasHTML = "";
            this.questoes.forEach((q, index) => {
                const resposta = this.shadowRoot.querySelector(
                    `input[name="questao${index}"]:checked`
                );
                const respostaUsuario = resposta
                    ? Number(resposta.value)
                    : null;
                const acertou = respostaUsuario === q.correta;
                if (acertou) {
                    nota++;
                }
                respostasHTML += `
                <p>
                <strong>${q.pergunta}</strong>
                <br>
                Sua resposta:
                ${
                respostaUsuario !== null
                ? q.alternativas[respostaUsuario]
                : "Não respondeu"
                }
                <br>
                Resposta correta:
                ${q.alternativas[q.correta]}
                </p>
                `;
            });
            resultado.innerHTML = `
            <h3>
            Nota: ${nota}/${this.questoes.length}
            </h3>
            ${respostasHTML}
            <button id="refazer">
                Refazer prova
            </button>
            `;
            const refazer = this.shadowRoot.getElementById("refazer");
            refazer.addEventListener("click", () => {
                this.render();
            });
        });
    }
}
customElements.define("minha-prova", MinhaProva);