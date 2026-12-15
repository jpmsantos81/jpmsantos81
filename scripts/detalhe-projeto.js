import { projetosSalvos } from "./projetos.js";
import { tecnologias } from "./tecnologias.js";

const slug = document.body.dataset.projeto;
const projeto = projetosSalvos.find(item => item.slug === slug);
const pagina = document.getElementById("project-detail");

if (!projeto || !pagina) {
    throw new Error(`Não foi possível carregar o projeto "${slug}".`);
}

function obterTecnologia(nome) {
    const tecnologia = tecnologias.find(item =>
        item.nomes.some(alias => alias.toLowerCase() === nome.toLowerCase())
    );

    if (!tecnologia) {
        throw new Error(`Tecnologia não cadastrada: ${nome}`);
    }

    return tecnologia;
}

function conteudoOuPlaceholder(conteudo, instrucao) {
    if (conteudo.trim()) {
        return `<p>${conteudo}</p>`;
    }

    return `<p class="project-detail-placeholder">${instrucao}</p>`;
}

const itensTecnologia = projeto.tecs.map(nome => {
    const tecnologia = obterTecnologia(nome);
    return `
        <span>
            <img src="../${tecnologia.imagem}" alt="" loading="lazy">
            ${tecnologia.nomes[0]}
        </span>`;
}).join("");
const ano = projeto.anoCriacao
    ? `<span>Ano de criação · ${projeto.anoCriacao}</span>`
    : "";

document.title = `${projeto.titulo} | Projetos`;
pagina.style.setProperty("--project-accent", projeto.accent);
pagina.innerHTML = `
    <a class="project-back-link" href="index.html"><span aria-hidden="true">←</span> Todos os projetos</a>
    <article class="project-story">
        <div class="project-hero">
            <img src="../imgs/projetos/${projeto.img}" alt="${projeto.titulo}" fetchpriority="high">
            <div class="project-hero-copy">
                <div class="section-kicker">Projeto em destaque</div>
                <h1>${projeto.nome}</h1>
                <p>${projeto.desc}</p>
            </div>
        </div>
        <div class="project-detail-content">
            <div class="project-meta">
                <span>${projeto.plataformas}</span>
                ${ano}
            </div>
            <section class="project-detail-section">
                <h2>Tecnologias utilizadas</h2>
                <div class="project-detail-techs">${itensTecnologia}</div>
            </section>
            <section class="project-detail-section">
                <h2>Como desenvolvi</h2>
                ${conteudoOuPlaceholder(
                    projeto.comoFoiFeito,
                    "Adicione aqui as etapas do desenvolvimento, as decisões técnicas e como as tecnologias foram usadas."
                )}
            </section>
            <section class="project-detail-section">
                <h2>Desafios e aprendizados</h2>
                ${conteudoOuPlaceholder(
                    projeto.desafios,
                    "Conte qual foi o principal desafio deste projeto, como você o enfrentou e o que aprendeu."
                )}
            </section>
            <div class="project-detail-footer">
                <a href="index.html">← Explorar outros projetos</a>
                <a href="../index.html#sobre-mim">Voltar ao portfólio</a>
            </div>
        </div>
    </article>`;
