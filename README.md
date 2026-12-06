
# ultra-legacy-css

### **Autor:** José Augusto Wennek Fiuza

Este projeto tem como objetivo implementar progressivamente e de forma didática uma aplicação web para a empresa de estética automotiva **Ultra Legacy**, focada no agendamento de serviços automotivos com desconto fidelidade.

## 📌 Segunda Entrega — Layout Responsivo com Framework CSS (A Casca)

Nesta etapa, foi desenvolvida a interface responsiva da aplicação, utilizando Materialize CSS, Tailwind CSS e Sass, com base nas telas desenvolvidas no Stitch.

O projeto apresenta páginas adaptáveis para dispositivos móveis e desktop, componentes visuais, menu lateral, modais, Design Tokens e imagens otimizadas.

As regras de negócio, validações e integração com a API Fake serão desenvolvidas nas próximas etapas.

## 📚 Documentação do Projeto

- [📄 Product Requirements Document (PRD)](docs/prd.md) - Visão geral, atores e histórias de usuário.
- [🛠️ Especificação Técnica (Architecture)](docs/architecture.md) - Diagrama de banco de dados, dicionário de dados e planejamento da API.
- [🎨 Design System](docs/DESIGN.md)
- [📋 Mapa de IDs](docs/mapa-ids.md)
- [📝 Defesa Técnica](docs/defesa-tecnica.md)
- [🔍 Verificação do Projeto](docs/verificacao.md)

## 🎨 Design

- [🖼️ Protótipo no Stitch](https://stitch.google.com/projects/5285774938795696138) - Telas da aplicação.

## 🌐 Repositório do Projeto

https://github.com/jose-augusto-wennek/sistema-para-est-tica-automotiva


## 🌐 Site em Produção - GitHub Pages

[Ultra Legacy - Acessar site](https://jose-augusto-wennek.github.io/sistema-para-est-tica-automotiva/)


## 💻 Tecnologias e Dependências

- **HTML5** - Estrutura das páginas.
- **CSS3** - Estilização e responsividade.
- **Materialize CSS 1.0.0** - Grid responsivo e componentes visuais e JavaScript.
- **Tailwind CSS 4.1.10** - Classes utilitárias de estilização.
- **Sass 1.89.2** - Variáveis, mixins, funções e modularização do CSS.
- **JavaScript** - Inicialização dos componentes e interatividade da interface.
- **PostCSS** - Processamento de CSS.
- **Sharp** - Processamento e otimização de imagens.
- **WebP** - Formato moderno de imagens.
- **Node.js e NPM** - Gerenciamento de dependências.
- **Git e GitHub** - Controle de versão.

## 📂 Estrutura do Projeto

```text
ultra-legacy/
├── assets/
│   ├── css/
│   ├── img/
│   ├── js/
│   │   └── main.js
│   └── scss/
│       ├── _tokens.scss
│       ├── _mixins.scss
│       └── main.scss
├── docs/
│   ├── README.md
│   ├── architecture.md
│   ├── prd.md
│   ├── DESIGN.md
│   ├── mapa-ids.md
│   ├── defesa-tecnica.md
│   └── verificacao.md
├── scripts/
├── index.html
├── servicos.html
├── agendamento.html
├── detalhes.html
├── login.html
├── cadastro.html
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 📱 Responsividade

A aplicação foi desenvolvida para se adaptar a diferentes tamanhos de tela, utilizando o grid do Materialize, Flexbox, CSS Grid, unidades relativas e tipografia fluida.

### Desktop

![Versão Desktop](docs/screenshots/desktop.png)

### Mobile

![Versão Mobile](docs/screenshots/mobile.png)

### Menu Mobile

![Menu Mobile](docs/screenshots/menu-mobile.png)

## ✅ Checklist | Indicadores de Desempenho (ID) dos Resultados de Aprendizagem (RA)

### RA1 - Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos.

- [x] ID 01 - Prototipa interfaces adaptáveis para no mínimo os tamanhos de tela mobile e desktop, usando ferramentas de design tradicionais (Figma, Quant UX ou Sketch) ou IA (Stitch).
- [x] ID 02 - Implementa layout responsivo com Framework CSS (Bootstrap, Materialize, Tailwind + DaisyUI) usando Flexbox ou Grid do próprio framework.
- [x] ID 03 - Implementa layout responsivo com CSS puro, usando Flexbox ou Grid Layout.
- [x] ID 04 - Utiliza componentes prontos de um Framework CSS (ex.: card, button) e componentes JavaScript do framework (ex.: modal, carousel).
- [x] ID 05 - Cria layout fluido usando unidades relativas (vw, vh, %, em, rem) no lugar de unidades fixas (px).
- [x] ID 06 - Aplica um Design System consistente (cores, tipografia, padrões de componentes) em toda a aplicação.
- [x] ID 07 - Utiliza Sass (SCSS) com ou sem framework, aplicando variáveis, mixins e funções para modularizar o código.
- [x] ID 08 - Aplica tipografia responsiva (media queries mobile first) ou tipografia fluida (função clamp() + unidades relativas).
- [x] ID 09 - Aplica técnicas de responsividade de imagens usando CSS (object-fit, containers com unidades relativas).
- [x] ID 10 - Otimiza imagens usando formatos modernos (WebP) e carregamento adaptativo (srcset, picture, ou parâmetros do Cloudinary).

### RA2 - Realizar tratamento de formulários e aplicar validações customizadas no lado cliente.

- [ ] ID 11 - Implementa validação HTML nativa (campos obrigatórios, tipos, limites de caracteres) com mensagens de erro/sucesso no lado cliente.
- [ ] ID 12 - Aplica expressões regulares (REGEX) para validações customizadas (e-mail, telefone, datas, etc.)
- [ ] ID 13 - Utiliza elementos de seleção em formulários (checkbox, radio, select) para coleta de dados.
- [ ] ID 14 - Implementa leitura e escrita no Web Storage (localStorage/sessionStorage) para persistir dados localmente.

### RA3 - Aplicar ferramentas para otimização do processo de desenvolvimento web.

- [x] ID 15 - Configura ambiente com Node.js e NPM para gerenciamento de pacotes e dependências.
- [x] ID 16 - Utiliza boas práticas de versionamento no Git/GitHub (branch main ou branches específicos, uso de .gitignore).
- [x] ID 17 - Mantém um README.md padronizado, conforme template da disciplina, com checklist preenchido.
- [x] ID 18 - Organiza arquivos do projeto de forma modular, seguindo padrão de exemplo fornecido.
- [ ] ID 19 - Configura linters e formatadores (ESLint, Prettier) para manter qualidade e padronização do código.

### RA4 - Aplicar bibliotecas de funções e componentes em JavaScript para aprimorar a interatividade de páginas web.

- [ ] ID 20 - Utiliza jQuery para manipulação do DOM e interatividade (eventos, animações, manipulação de elementos)
- [ ] ID 21 - Integra e configura um plugin jQuery relevante (ex.: jQuery Mask Plugin).

### RA5 - Efetuar requisições assíncronas para uma API fake e APIs públicas, permitindo a obtenção e manipulação de dados dinamicamente.

- [ ] ID 22 - Realiza requisições assíncronas para uma API fake (ex.: JSON Server) para persistir dados de um formulário.
- [ ] ID 23 - Realiza requisições assíncronas para uma API fake para exibir dados na página.
- [ ] ID 24 - Realiza requisições assíncronas para APIs públicas reais (OpenWeather, ViaCEP etc.), exibindo os dados e tratando erros.

## 🚀 Manual de execução

### Pré-requisitos

- Node.js
- NPM
- Git
- Visual Studio Code
- Extensão Live Server

### 1. Clonar o repositório

```bash
git clone https://github.com/jose-augusto-wennek/sistema-para-est-tica-automotiva.git
```

### 2. Acessar a pasta do projeto

```bash
cd sistema-para-est-tica-automotiva
```

### 3. Acessar a branch principal

```bash
git checkout main
```

### 4. Instalar as dependências

```bash
npm install
```

### 5. Compilar os arquivos CSS

```bash
npm run css:build
```

A compilação também é executada automaticamente após a instalação das dependências.

### 6. Executar a aplicação

- Abrir o projeto no Visual Studio Code.
- Abrir o arquivo `index.html`.
- Clicar com o botão direito sobre o arquivo.
- Selecionar **Open with Live Server**.

## 📌 Versionamento

O projeto utiliza Git e GitHub para controle de versão, mantendo o histórico das entregas anteriores e utilizando a branch `main`.

A pasta `node_modules` é ignorada por meio do arquivo `.gitignore`.
