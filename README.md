# 🦇 THE VENGEANCE

> **Plataforma Web Interativa, Investigativa e Analítica inspirada no universo de Gotham City.**

---

## 📖 Sobre o Projeto

A **The Vengeance** surge como uma plataforma web interativa e investigativa inspirada no universo do Batman e de Gotham City, unindo imersão narrativa, desafios lógicos e análise de dados em uma dashboard dinâmica com os perfis e indicadores dos investigadores cadastrados.

Desenvolvida com estética *dark noir* de alto contraste, a aplicação transforma o consumo de conteúdo sobre os personagens e dilemas éticos de Gotham em uma jornada orientada a dados — permitindo que cada usuário crie sua identidade investigativa, resolva enigmas em um terminal criptografado, descubra sua afinidade psicológica com figuras icônicas da cidade e explore métricas em tempo real.

---

## 🛠️ Como o Projeto Foi Feito

A aplicação foi construída seguindo uma arquitetura **full-stack modular**, integrando interface temática responsiva, API REST própria e banco de dados relacional:

* **Front-End Temático (`HTML5`, `CSS3`, `JavaScript ES6+`):** Construção de uma experiência web completa composta pelas páginas **Home**, **História / Além da Máscara**, **Bat-Família**, **Versões do Batman**, **Vilões**, **Perfil do Investigador**, **Terminal Interativo do Charada**, **Quiz de Personalidade** e **Dashboard Analítica**.
* **Back-End & API REST (`Node.js`, `Express`):** Toda a lógica de cadastro, autenticação, edição de perfil e registro/consulta do quiz foi estruturada sobre a arquitetura **web-data-viz**, organizada de forma desacoplada em **Rotas**, **Controllers** e **Models**.
* **Visualização de Dados (`Chart.js`):** Os indicadores comportamentais, distribuições de perfis e comparações de atributos dos investigadores são renderizados dinamicamente na dashboard por meio da biblioteca **Chart.js**.
* **Banco de Dados Relacional (`MySQL`):** Toda a persistência dos dados cadastrais, perfis de personagens, pesos de atributos e histórico de resultados do quiz é armazenada no banco de dados **`gotham_quiz`**.

---

## ⚡ Destaques Técnicos

* 🔌 **Consumo de API REST Própria:** Comunicação assíncrona (`fetch API`) entre o front-end e os endpoints em Node.js/Express, contemplando fluxos de autenticação, cadastro, envio/consulta de resultados do quiz e atualização dinâmica de perfil via rota `PUT /usuarios/atualizar`.
* 🧠 **Quiz Psicológico de 6 Atributos × 6 Personagens:** Algoritmo de cálculo dinâmico de afinidade que avalia os eixos de **Lógica**, **Trauma**, **Brutalidade**, **Influência**, **Intimidação** e **Moralidade**, cruzando as respostas do investigador com o perfil base de seis personagens emblemáticos de Gotham.
* 💻 **Terminal Investigativo Estilo Arkham:** Interface inspirada nos sistemas do **Charada** (`Riddler Terminal`), permitindo a execução de comandos e decifração de enigmas lógicos diretamente pelo navegador.
* 🔐 **Gerenciamento de Sessão e Identidade Visual Padronizada:** Controle de estado do usuário autenticado via `sessionStorage` e design system *dark noir* consistente em todas as telas — utilizando fundo preto absoluto (`#000000`), acentos em vermelho carmesim (`#E72B29`) e as tipografias **`Oswald`** (títulos e impacto visual) e **`IBM Plex Mono`** (dados, código e terminal).

---

## 🗄️ Modelagem de Dados (`gotham_quiz`)

A estrutura relacional do banco de dados **`gotham_quiz`** foi modelada para garantir integridade referencial entre os investigadores cadastrados, os arquétipos de personagens, seus atributos base e os resultados obtidos no quiz:

```mermaid
erDiagram
    Usuario ||--o{ Resultado_quiz : "realiza"
    Personagem ||--o{ Resultado_quiz : "define afinidade"
    Personagem ||--o{ Atributo_personagem : "possui perfil base"

    Usuario {
        int id PK
        varchar nome
        varchar email
        varchar descricao
        varchar imagemUrlPerfil
        varchar senha
        datetime dtCadastro
    }

    Personagem {
        int id PK
        varchar nome
        varchar alinhamento
        varchar imagemUrl
        varchar tags
        text descricao
    }

    Atributo_personagem {
        int fkPersonagem FK
        int logica
        int trauma
        int brutalidade
        int influencia
        int intimidacao
        int moralidade
    }

    Resultado_quiz {
        int idResultado PK
        int fkUsuario FK
        int fkPersonagemSimilar FK
        int logica
        int trauma
        int brutalidade
        int influencia
        int intimidacao
        int moralidade
    }
```

### Resumo das Entidades
* **`Usuario`:** Armazena as credenciais, biografia (`descricao`), avatar selecionado (`imagemUrlPerfil`) e data de ingresso do investigador.
* **`Personagem`:** Cataloga os personagens de Gotham, seus alinhamentos, tags características, descrições e recursos visuais.
* **`Atributo_personagem`:** Define a pontuação de referência nos 6 atributos psicológicos para cada personagem cadastrado.
* **`Resultado_quiz`:** Registra cada tentativa concluída pelo usuário, armazenando seus 6 índices individuais e vinculando-o ao personagem de maior compatibilidade (`fkPersonagemSimilar`).

---

## 🔄 Estrutura do Projeto e Fluxo de Comunicação

A organização interna da **The Vengeance** segue a separação de responsabilidades em camadas, garantindo que a interface visual, as regras de negócio e o acesso ao banco de dados operem de forma limpa e escalável:

```mermaid
flowchart LR
    subgraph FrontEnd["🖥️ Front-End (Public)"]
        Pages["Páginas HTML / CSS<br/>(Home, Lore, Perfil, Quiz, Terminal, Dashboard)"]
        Logic["JavaScript ES6+<br/>(sessionStorage, Fetch API, Chart.js)"]
    end

    subgraph BackEnd["⚙️ API REST (Node.js + Express)"]
        Routes["Routes<br/>(Mapeamento de Endpoints HTTP)"]
        Controllers["Controllers<br/>(Validação e Regras de Negócio)"]
        Models["Models<br/>(Queries SQL e Persistência)"]
    end

    subgraph Database["🗄️ Banco de Dados"]
        MySQL[("MySQL<br/>(gotham_quiz)")]
    end

    Pages <--> Logic
    Logic <-->|"Requisições JSON<br/>(GET, POST, PUT)"| Routes
    Routes <--> Controllers
    Controllers <--> Models
    Models <-->|"Pool de Conexões<br/>(mysql2)"| MySQL
```

* **Camada de Apresentação (Front-End):** Responsável pela renderização das páginas temáticas, validação de formulários, gerenciamento de sessão no navegador, interações do terminal e plotagem dos gráficos analíticos.
* **Camada de Roteamento (`Routes`):** Intercepta as requisições HTTP vindas do cliente e as direciona para os controladores correspondentes (ex.: `/usuarios`, `/quiz`, `/dashboard`).
* **Camada de Controle (`Controllers`):** Trata os parâmetros recebidos, aplica validações de entrada, coordena o fluxo de resposta e retorna os status HTTP adequados.
* **Camada de Dados (`Models` & `Database`):** Encapsula as instruções SQL (`SELECT`, `INSERT`, `UPDATE`) e executa a comunicação direta com o servidor **MySQL** por meio do módulo de configuração de conexão.

---

## 🧩 Funcionalidades

* 🔐 **Login e Cadastro de Investigadores:** Autenticação completa de usuários com validação de credenciais, persistência de dados no MySQL e manutenção de sessão ativa via `sessionStorage`.
* 🦇 **Páginas Temáticas Imersivas:** Seções dedicadas à narrativa de Gotham City, explorando a **História / Além da Máscara**, a **Bat-Família**, as diferentes **Versões do Batman** e os principais **Vilões**.
* 👤 **Perfil Personalizável:** Área exclusiva do investigador com **edição inline** de informações pessoais (nome e biografia via `PUT /usuarios/atualizar`) e galeria de seleção de avatares temáticos.
* 🧠 **Quiz de Personalidade Psicológico:** Avaliação interativa estruturada em **6 atributos** (`Lógica`, `Trauma`, `Brutalidade`, `Influência`, `Intimidação` e `Moralidade`) cruzados entre **6 personagens icônicos** para determinar o perfil dominante do usuário.
* 💻 **Terminal Interativo do Charada:** Console investigativo inspirado na estética de Arkham para inserção de comandos, desbloqueio de pistas e resolução de enigmas lógicos.
* 📊 **Dashboard Analítica (`Chart.js`):** Painel dinâmico integrado à API `web-data-viz` e ao banco MySQL, exibindo gráficos comparativos dos atributos do investigador, distribuição dos personagens mais compatíveis e indicadores gerais da plataforma.

---

## 🚀 Como Rodar Localmente

Siga os passos abaixo para executar a **The Vengeance** em seu ambiente local:

### 1. Pré-requisitos
Certifique-se de ter instalado em sua máquina:
* [Node.js](https://nodejs.org/) (v18 ou superior)
* [MySQL Server](https://dev.mysql.com/downloads/) (ou MySQL Workbench)
* [Git](https://git-scm.com/)

### 2. Clonar o Repositório
```bash
git clone https://github.com/guibenat/the-vengeance.git
cd the-vengeance
```
*(Ajuste o nome do repositório na URL caso esteja utilizando outro slug no seu perfil `guibenat`.)*

### 3. Configurar o Banco de Dados MySQL
1. Abra o **MySQL Workbench** (ou terminal MySQL) e execute o script SQL do projeto localizado na pasta de banco de dados (`src/database/script-tabelas.sql`) para criar o schema **`gotham_quiz`**, suas tabelas e os registros iniciais de personagens e atributos:
```sql
CREATE DATABASE IF NOT EXISTS gotham_quiz;
USE gotham_quiz;
-- Execute o restante do script de criação das tabelas e inserts iniciais
```

### 4. Configurar as Variáveis de Ambiente
Na raiz do projeto, crie ou edite o arquivo **`.env.dev`** com as credenciais do seu servidor MySQL local:
```env
AMBIENTE_PROCESSO=desenvolvimento

# Configurações de conexão com o banco de dados
DB_HOST=localhost
DB_DATABASE=gotham_quiz
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_PORT=3306

# Configurações do servidor da aplicação
APP_PORT=3333
APP_HOST=localhost
```

### 5. Instalar as Dependências e Iniciar a Aplicação
No terminal, dentro da pasta raiz do projeto, execute:
```bash
npm install
npm start
```

### 6. Acessar no Navegador
Após visualizar a confirmação de que o servidor está ativo no terminal, abra o navegador e acesse:
```text
http://localhost:3333
```

---

## 👨‍💻 Autor

Desenvolvido por **Guilherme Benatte** (`@guibenat`) — Projeto Individual do 1º Semestre de Análise e Desenvolvimento de Sistemas (**SPTech**).
