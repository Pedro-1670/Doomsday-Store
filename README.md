# Doomsday Store

Vitrine digital responsiva de vestuário geek e streetwear, inspirada em Avengers: Doomsday. O projeto apresenta uma curadoria de produtos com navegação por categorias e redirecionamento para anúncios na Shopee.

**[Acessar demonstração](https://doomsdaystore.vercel.app)**

## Funcionalidades

- Catálogo responsivo com filtros por categoria.
- Destaque de produtos e perguntas frequentes.
- Animações de entrada com suporte à preferência por movimento reduzido.
- Navegação por teclado e indicadores de foco.
- Contagem dinâmica de produtos filtrados.
- Redirecionamento para produtos por meio de links de afiliado.

## Tecnologias

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura semântica |
| CSS3 | Estilização, responsividade e animações |
| JavaScript | Interatividade e filtros |
| WOFF2 | Fontes locais otimizadas |
| Git e GitHub | Controle de versão |
| Vercel | Hospedagem e deployment |

O projeto utiliza tecnologias web nativas, sem frameworks, dependências de build ou instalação obrigatória de pacotes.

## Estrutura do projeto

```text
Doomsday-Store/
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── fonts/
│   │   ├── Anton-Regular.woff2
│   │   ├── Inter-Variable.woff2
│   │   ├── OFL-Anton.txt
│   │   └── OFL-Inter.txt
│   ├── img/
│   └── js/
│       └── app.js
├── .gitignore
├── index.html
├── README.md
├── robots.txt
├── sitemap.xml
└── vercel.json
```

## Execução local

Clone o repositório:

```bash
git clone https://github.com/Pedro-1670/Doomsday-Store.git
```

Acesse a pasta:

```bash
cd Doomsday-Store
```

Abra o arquivo `index.html` diretamente no navegador ou utilize um servidor estático local, como a extensão Live Server do VS Code.

Não é necessário instalar dependências para executar o projeto.

## Performance e acessibilidade

- Fontes locais em formato WOFF2.
- Preload dos recursos tipográficos essenciais.
- Carregamento otimizado de imagens.
- JavaScript sem dependências externas.
- Suporte à preferência por movimento reduzido.
- Navegação acessível por teclado.
- Layout adaptável a diferentes tamanhos de tela.

## Segurança

O ambiente de hospedagem utiliza headers de segurança configurados no arquivo `vercel.json`:

- Content-Security-Policy (CSP).
- X-Content-Type-Options.
- X-Frame-Options.
- Referrer-Policy.
- Permissions-Policy.

A política CSP restringe scripts, estilos e fontes à própria origem do site, reduzindo a exposição a recursos externos não autorizados.

O projeto não processa pagamentos, pedidos ou credenciais de usuários.

## Tipografia e licenças

As fontes Anton e Inter são hospedadas localmente em formato WOFF2, eliminando a necessidade de requisições externas para serviços de tipografia.

Ambas são distribuídas sob a SIL Open Font License 1.1. Os respectivos arquivos de licença estão disponíveis em `assets/fonts/`.

## Aviso de afiliados

Os links de produtos podem gerar comissões de afiliado. Preços, disponibilidade e avaliações estão sujeitos a alterações e devem ser confirmados na plataforma de destino.

Marcas, personagens e imagens de terceiros pertencem aos respectivos titulares.

## Autor

Desenvolvido por **Pedro Ryan**.

[GitHub](https://github.com/Pedro-1670) · [Portfólio](https://portfolio-pedro-ryan.netlify.app)