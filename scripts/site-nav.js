const header = document.getElementById("site-header");
const pathSegments = window.location.pathname.toLowerCase().split("/");
const inProjectsFolder = pathSegments[pathSegments.length - 2] === "projetos";
const homePage = inProjectsFolder ? "../index.html" : "index.html";
const projectsPage = inProjectsFolder ? "index.html" : "projetos/index.html";

header.innerHTML = `
    <nav class="site-nav" aria-label="Navegação principal">
        <a href="${homePage}#sobre-mim">Sobre mim</a>
        <a href="${homePage}#tecnologias">Tecnologias</a>
        <a href="${homePage}#destaques">Destaques</a>
        <a href="${homePage}#trajetoria">Trajetória</a>
        <a class="site-nav-projects" href="${projectsPage}">Projetos <span aria-hidden="true">↗</span></a>
    </nav>
`;

const footer = document.getElementById("site-footer");
footer.innerHTML = `
    <span class="footer-copy">© ${new Date().getFullYear()} Portfólio pessoal</span>
    <nav class="footer-nav" aria-label="Navegação do rodapé">
        <a href="${homePage}#sobre-mim">Início</a>
        <a href="${projectsPage}">Projetos</a>
        <a href="#site-header">Voltar ao topo ↑</a>
    </nav>
`;
