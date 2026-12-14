# ArtScan

Aplicação móvel (web) para um museu escolar: os visitantes leem um código QR junto a cada peça e consultam a informação da obra no telemóvel.

> **Aponta. Lê. Descobre.**

Projeto de Prova de Aptidão Profissional (PAP).

## Funcionalidades

- Leitura real de códigos QR através da câmara do telemóvel
- Página individual de cada obra (fotografia, autor, data, descrição, história, materiais, origem)
- Explorar a coleção com pesquisa e filtros por categoria
- Favoritos guardados no dispositivo
- Área de administração protegida por palavra-passe: adicionar, editar e eliminar obras, gerar e imprimir o QR único de cada obra
- Exportar e importar a coleção (cópia de segurança)
- Interface adaptada a Android e iOS, com navegação inferior (Início, Explorar, Ler QR, Favoritos)

## Estrutura do projeto

```
artscan/
├── index.html            Página principal e barra de navegação
├── css/
│   ├── base.css          Cores, reset e estrutura geral
│   ├── components.css    Hero, cartões, navegação, modal e avisos
│   └── pages.css         Detalhe da obra, leitor QR e administração
└── js/
    ├── utils.js          Funções utilitárias
    ├── icons.js          Ícones e logótipo ArtScan
    ├── demo-data.js      Obras de demonstração
    ├── db.js             Base de dados local (IndexedDB)
    ├── settings.js       Favoritos, palavra-passe e definições
    ├── qr.js             Geração, descarga e impressão de QR
    ├── components.js     Componentes reutilizáveis
    ├── views.js          Início, explorar, favoritos e detalhe
    ├── scanner.js        Leitor de QR (câmara)
    ├── admin.js          Área de administração
    ├── router.js         Navegação entre páginas
    ├── events.js         Eventos da interface
    └── app.js            Arranque da aplicação
```

## Tecnologias

HTML, CSS e JavaScript (sem frameworks). Bibliotecas: [jsQR](https://github.com/cozmo/jsQR) para ler QR e [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) para os gerar. Dados guardados no navegador com IndexedDB.

## Como usar

1. Publicar a pasta num alojamento com **HTTPS** (por exemplo GitHub Pages). A câmara só funciona em ligação segura.
2. Abrir a app, entrar em **Administração → Definições** e indicar o endereço público da app.
3. Gerar e imprimir os QR Codes das obras.

A palavra-passe inicial do administrador deve ser alterada logo no primeiro acesso.
