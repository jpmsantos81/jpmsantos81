import { tecnologias } from "./tecnologias.js";
import { projetosSalvos } from "./projetos.js";

const projetosScroll = document.getElementById("projetos-scroll-lateral");

if (!projetosScroll) {
    throw new Error("A seção de destaques não foi encontrada.");
}

projetosSalvos
    .filter(projeto => projeto.destaque)
    .forEach(projeto => {
        const card = document.createElement("a");
        card.classList.add("projeto");
        card.href = `projetos/${projeto.slug}.html`;
        card.setAttribute("aria-label", `Ver detalhes do projeto ${projeto.titulo}`);
        card.innerHTML = `
            <div class="projeto-conteudo">
                <div class="projeto-img" style="background-image: url('imgs/projetos/${projeto.img}');"></div>
                <h3 class="projeto-nome">${projeto.nome}</h3>
                <hr>
                <div class="projeto-desc">${projeto.desc}</div>
                <hr>
                <div class="projeto-tecs">
                    ${renderizarTecnologias(projeto.tecs)}
                </div>
            </div>
            <p>${projeto.plataformas}</p>`;
        projetosScroll.appendChild(card);
    });

function renderizarTecnologias(nomes) {
    return nomes
        .map(nome => {
            const tecnologia = tecnologias.find(tec =>
                tec.nomes.some(nomeTec => nomeTec.toLowerCase() === nome.toLowerCase())
            );

            if (!tecnologia) {
                throw new Error(`Tecnologia não cadastrada: ${nome}`);
            }

            const caminho = tecnologia.imagem.replace("imgs/", "");
            return `<img src="imgs/${caminho}" title="${tecnologia.nomes[0]}" alt="${tecnologia.nomes[0]}" class="tec">`;
        })
        .join("");
}

const animaveis = document.querySelectorAll("#sobre-mim .hero-inner, #destaques .projeto");
const observer = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("apareceu");
            observer.unobserve(entrada.target);
        }
    });
}, { threshold: 0.12 });

animaveis.forEach(elemento => observer.observe(elemento));
