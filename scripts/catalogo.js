import { projetosSalvos } from "./projetos.js";
import { tecnologias } from "./tecnologias.js";

const catalogo = document.getElementById("project-catalog");
const filtros = document.getElementById("technology-filters");
const campoBusca = document.getElementById("project-search");
const contador = document.getElementById("project-results-count");
const limpar = document.getElementById("clear-filters");
const vazio = document.getElementById("empty-results");
const linhaDoTempo = document.getElementById("project-timeline");

if (!catalogo || !filtros || !campoBusca || !contador || !limpar || !vazio || !linhaDoTempo) {
    throw new Error("Não foi possível inicializar o catálogo de projetos.");
}

function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function encontrarTecnologia(nome) {
    const tecnologia = tecnologias.find(item =>
        item.nomes.some(alias => alias.toLowerCase() === nome.toLowerCase())
    );

    if (!tecnologia) {
        throw new Error(`Tecnologia não cadastrada: ${nome}`);
    }

    return tecnologia;
}

function obterTecnologia(nome) {
    return encontrarTecnologia(nome).nomes[0];
}

function criarFiltros() {
    const nomes = [...new Set(projetosSalvos.flatMap(projeto => projeto.tecs.map(obterTecnologia)))];

    filtros.innerHTML = nomes.map((nome, index) => {
        const id = `filtro-tecnologia-${index}`;
        return `
            <label class="technology-chip" for="${id}">
                <input id="${id}" type="checkbox" value="${nome}">
                <span>${nome}</span>
            </label>`;
    }).join("");
}

function criarCartao(projeto) {
    const link = document.createElement("a");
    link.className = "project-catalog-card";
    link.href = `${projeto.slug}.html`;
    link.style.setProperty("--project-accent", projeto.accent);
    link.innerHTML = `
        <div class="catalog-card-image">
            <img src="../imgs/projetos/${projeto.img}" alt="" loading="lazy">
        </div>
        <div class="catalog-card-content">
            <h2>${projeto.nome}</h2>
            <p>${projeto.desc.replace(/<br\s*\/?>/gi, " ")}</p>
            <ul class="catalog-card-techs" aria-label="Tecnologias">
                ${projeto.tecs.map(nome => {
                    const tecnologia = encontrarTecnologia(nome);
                    return `<li><img src="../${tecnologia.imagem}" alt="${tecnologia.nomes[0]}" title="${tecnologia.nomes[0]}" loading="lazy"></li>`;
                }).join("")}
            </ul>
        </div>`;
    return link;
}

function renderizarCatalogo() {
    const busca = normalizar(campoBusca.value.trim());
    const tecnologiasAtivas = [...filtros.querySelectorAll("input:checked")].map(input => input.value);
    const resultados = projetosSalvos.filter(projeto => {
        const textoBusca = normalizar(`${projeto.titulo} ${projeto.desc} ${projeto.plataformas} ${projeto.tecs.join(" ")}`);
        const correspondeBusca = !busca || textoBusca.includes(busca);
        const tecnologiasProjeto = projeto.tecs.map(obterTecnologia);
        const correspondeTecnologia = tecnologiasAtivas.length === 0
            || tecnologiasAtivas.some(nome => tecnologiasProjeto.includes(nome));
        return correspondeBusca && correspondeTecnologia;
    });

    catalogo.replaceChildren(...resultados.map(criarCartao));
    vazio.hidden = resultados.length > 0;
    contador.textContent = `${resultados.length} ${resultados.length === 1 ? "projeto encontrado" : "projetos encontrados"}`;
}

function renderizarLinhaDoTempo() {
    const comAno = projetosSalvos
        .map((projeto, indice) => ({ projeto, indice, ano: Number(projeto.anoCriacao) }))
        .sort((a, b) => {
            const anoA = Number.isInteger(a.ano) && a.projeto.anoCriacao !== null && a.projeto.anoCriacao !== ""
                ? a.ano
                : Infinity;
            const anoB = Number.isInteger(b.ano) && b.projeto.anoCriacao !== null && b.projeto.anoCriacao !== ""
                ? b.ano
                : Infinity;
            return anoA - anoB || a.indice - b.indice;
        });

    linhaDoTempo.innerHTML = comAno.map(({ projeto }) => `
        <li class="project-timeline-item" style="--project-accent:${projeto.accent}">
            <span class="project-timeline-dot" aria-hidden="true"></span>
            <span class="project-timeline-year">${projeto.anoCriacao || "Ano a definir"}</span>
            <a href="${projeto.slug}.html">${projeto.titulo}</a>
        </li>`).join("");
}

criarFiltros();
renderizarCatalogo();
renderizarLinhaDoTempo();
campoBusca.addEventListener("input", renderizarCatalogo);
filtros.addEventListener("change", renderizarCatalogo);
limpar.addEventListener("click", () => {
    campoBusca.value = "";
    filtros.querySelectorAll("input").forEach(input => {
        input.checked = false;
    });
    renderizarCatalogo();
});
