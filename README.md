# 🖼️ Image Generator com OpenAI e React

Este projeto é uma aplicação simples em **React** que gera imagens a
partir de descrições de texto utilizando a **API de geração de imagens
da OpenAI** EM AULA GRAVADO.

## 🚀 Funcionalidades

-   Caixa de texto para inserir a descrição da imagem desejada.
-   Botão para gerar imagens via API da OpenAI.
-   Exibição da imagem gerada em tempo real.

## 📂 Estrutura do Projeto

    src/
     ├── ImageGenerator.js   # Componente principal
     ├── ImageGenerator.css  # Estilos do componente
     └── index.js            # Ponto de entrada do React

## 🛠️ Tecnologias Utilizadas

-   **React** (hooks: `useState`, `useRef`)
-   **Fetch API** para requisições HTTP
-   **OpenAI Image Generation API**

## ⚙️ Como Rodar o Projeto

1.  Clone este repositório:

    ``` bash
    git clone https://github.com/seu-usuario/image-generator.git
    cd image-generator
    ```

2.  Instale as dependências:

    ``` bash
    npm install
    ```

3.  Configure sua **API Key** da OpenAI:

    -   **⚠️ Importante:** nunca exponha sua chave diretamente no
        frontend.
    -   O código atual utiliza a key direto, apenas para testes.\
    -   O recomendado é criar um **backend intermediário** para proteger
        sua chave.

    No arquivo `ImageGenerator.js`, substitua:

    ``` js
    Authorization: "Bearer SUA_API_KEY"
    ```

4.  Rode o projeto:

    ``` bash
    npm start
    ```

5.  Abra no navegador:

        http://localhost:3000

## ⚠️ Observações Importantes

-   O endpoint usado (`/v1/images/generations`) é o modelo **antigo**.\
    Hoje a OpenAI recomenda usar o modelo **`gpt-image-1`**.
-   **Nunca deixe sua API Key exposta no frontend.**\
    Se for publicar esse projeto, crie um **servidor backend** para
    fazer as chamadas à API.
-   Se a API retornar erro, a aplicação pode quebrar --- é recomendável
    adicionar **tratamento de erros**.

## 📌 Exemplo de Uso

Digite algo como:

    Um gato astronauta no espaço segurando uma pizza

E clique em **Gerar Imagem**. A imagem aparecerá logo abaixo.

------------------------------------------------------------------------

💡 **Próximos Passos** - Migrar para `gpt-image-1`. - Criar backend em
Node/Express ou Next.js para proteger a chave. - Melhorar tratamento de
erros e loading state.
