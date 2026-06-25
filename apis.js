async function carregar() {

    try {

        const respostas = await Promise.all([

            fetch("https://ghibliapi.vercel.app/films"),

            fetch("https://api.mymemory.translated.net/get?q=hello&langpair=en|pt-BR"),

            fetch("https://jsonplaceholder.typicode.com/posts/1")

        ]);

        const dados = await Promise.all(
            respostas.map(r => r.json())
        );

        const filme = dados[0][0];
        const traducao = dados[1].responseData.translatedText;
        const post = dados[2];


        document.querySelector("main").innerHTML = `

        <h1>Informações obtidas com Promise.all</h1>

        <p>
        Esta página consulta três APIs diferentes ao mesmo tempo utilizando
        <strong>Promise.all()</strong>.
        </p>

        <section>

            <h2>🎬 Studio Ghibli</h2>

            <p>
            Exemplo de filme retornado pela API:
            </p>

            <p><strong>Título:</strong> ${filme.title}</p>

            <p><strong>Diretor:</strong> ${filme.director}</p>

            <p><strong>Ano:</strong> ${filme.release_date}</p>

        </section>


        <section>

            <h2>🌐 API de Tradução</h2>

            <p>
            Tradução automática da palavra "hello".
            </p>

            <p><strong>Resultado:</strong> ${traducao}</p>

        </section>



        <section>

            <h2>📝 JSONPlaceholder</h2>

            <p>
            Exemplo de postagem fictícia utilizada para testes.
            </p>

            <p><strong>Título:</strong> ${post.title}</p>

        </section>

        `;

    }

    catch (erro) {

        console.error(erro);

        document.querySelector("main").innerHTML = `

        <h2>Erro ao carregar informações</h2>

        <p>
        Não foi possível acessar uma das APIs.
        </p>

        `;

    }

}

carregar();