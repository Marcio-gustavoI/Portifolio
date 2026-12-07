// =========================================================================
// 1. SAUDAÇÃO DINÂMICA CONFORME O HORÁRIO DO DIA
// =========================================================================
function definirSaudacao() {
    const elementoMensagem = document.getElementById("mensagem");
    if (!elementoMensagem) return;

    const horaAtual = new Date().getHours();
    let saudacao = "Olá! Eu sou";

    if (horaAtual >= 5 && horaAtual < 12) {
        saudacao = "Bom dia! Eu sou";
    } else if (horaAtual >= 12 && horaAtual < 18) {
        saudacao = "Boa tarde! Eu sou";
    } else {
        saudacao = "Boa noite! Eu sou";
    }

    elementoMensagem.textContent = saudacao;
}

// =========================================================================
// 2. LISTA DE PROJETOS
// Só os campos com "TODO" precisam ser preenchidos por você.
// =========================================================================
const projetos = [
    {
        nome: "NeweLog",
        contexto: "NeweLog — 3º Semestre (2026-2)",
        descricao: "Plataforma web de gestão logística com dashboard de rentabilidade, viagens, motoristas e veículos.",
        imagem: "img/Projeto4.jpeg",
        altImagem: "Dashboard do sistema NeweLog com indicadores de rentabilidade, custos, viagens e gráfico de rentabilidade por veículo",
        tecnologias: ["Java", "Spring Boot", "TypeScript", "React"],
        linkSite: null,
        linkRepositorio: "https://github.com/OmniDevsOficial/API-Logistica",
        documentacao: {
            problema: "A empresa de logística precisava acompanhar rentabilidade, custos e desempenho de viagens, motoristas e veículos em um só lugar.",
            solucao: "Sistema web com dashboard de indicadores (rentabilidade, custo, margem e valor dos fretes), telas de Motoristas, Registros, Viagens e Ranking, e importação de dados de manifesto ou veículos.",
            metodologia: "Scrum em equipe (OmniDevs) no projeto integrador do 3º semestre da FATEC, com sprints. Atuei como Product Owner: refinei as User Stories, organizei e priorizei o backlog e alinhei os requisitos com a NeweLog.",
            desafios: "Requisitos pouco claros no início e regras de negócio complexas para refinar com o cliente, como a importação de dados de manifesto e veículos e o cálculo de custos, fretes e rentabilidade, mantendo as entregas viáveis dentro das sprints.",
            resultados: "Plataforma entregue ao final das sprints do 3º semestre, com dashboard de rentabilidade, fretes e custos, telas de Motoristas, Registros, Viagens e Ranking e importação de dados de manifesto ou veículos.",
            hardSkills: [
                { nome: "Scrum e gestão de backlog", texto: "Refinamento de User Stories, priorização do backlog e alinhamento de requisitos com a NeweLog." },
                { nome: "Java e Spring Boot", texto: "Tecnologias do back-end da plataforma, com as regras de fretes, custos e rentabilidade." },
                { nome: "React e TypeScript", texto: "Tecnologias do front-end, com dashboard, Motoristas, Registros, Viagens e Ranking." }
            ],
            softSkills: [
                { nome: "Comunicação com o cliente", texto: "No início do projeto, os requisitos estavam pouco claros. Como Product Owner, conversei com a NeweLog para esclarecer as regras de importação de manifesto e veículos e de cálculo de custos, fretes e rentabilidade, e transformei isso em User Stories para a equipe." },
                { nome: "Organização", texto: "Com regras de negócio complexas e sprints curtas, priorizei o backlog para manter as entregas viáveis dentro de cada sprint." }
            ]
        }
    },
    {
        nome: "API-Akaer",
        contexto: "Akaer — 2º Semestre (2026-1)",
        descricao: "Plataforma web para gerenciamento e filtragem de normas aeronáuticas.",
        imagem: "img/Projeto2.png",
        altImagem: "Tela da plataforma normativa com lista de normas aeronáuticas, códigos, órgãos emissores, status e revisões",
        tecnologias: ["TypeScript", "Node.js", "React", "Prisma ORM", "MySQL"],
        linkSite: null,
        linkRepositorio: "https://github.com/OmniDevsOficial/API-Akaer",
        documentacao: {
            problema: "A busca e o controle de normas aeronáuticas costumam ser descentralizados, e engenheiros perdem tempo filtrando status e órgão emissor em planilhas.",
            solucao: "Sistema web que centraliza o cadastro de normas e oferece busca avançada por status e órgão emissor. Atuei como Product Owner e também no back-end (rotas em Node.js e schema do banco com Prisma).",
            metodologia: "Scrum em equipe (OmniDevs), com sprints e backlog. Meu papel foi Product Owner: refinar requisitos com a Akaer e priorizar o backlog.",
            desafios: "Na Sprint 2, integrar o banco com o Prisma e organizar o versionamento no Git. Fiz alinhamentos rápidos com a equipe para redistribuir as tarefas.",
            resultados: "Plataforma entregue ao final das sprints do 2º semestre para a Akaer, com listagem e busca de normas, controle de revisões (normas ativas e obsoletas) e gerenciamento de usuários e solicitações.",
            hardSkills: [
                { nome: "TypeScript e Node.js", texto: "Configuração e integração das rotas do back-end (autonomia)." },
                { nome: "Prisma ORM e MySQL", texto: "Validação do schema do banco na Sprint 2, para garantir o funcionamento da busca e do filtro de normas (com ajuda da equipe)." },
                { nome: "React e Git", texto: "Trabalho com a interface da plataforma e versionamento do código em equipe (com ajuda da equipe)." }
            ],
            softSkills: [
                { nome: "Comunicação efetiva", texto: "Na Sprint 2, surgiram dificuldades no fluxo de versionamento e na integração do banco com o Prisma. Organizei alinhamentos rápidos com os desenvolvedores para redistribuir as tarefas de back-end sem sobrecarregar ninguém." },
                { nome: "Gestão de requisitos", texto: "Como Product Owner, refinei os requisitos com a Akaer e organizei o backlog da equipe OmniDevs." }
            ]
        }
    },
    {
        nome: "Planeja SJC",
        contexto: "FATEC SJC — 1º Semestre (2025-2)",
        descricao: "Site com gráficos interativos sobre o censo de São José dos Campos.",
        imagem: "img/Projeto3.png",
        altImagem: "Tela inicial do projeto Planeja SJC com gráfico de população por região",
        tecnologias: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind", "Python", "Flask", "Git", "Figma"],
        linkSite: "https://api-censo-2022.vercel.app/",
        linkRepositorio: "https://github.com/OmniDevsOficial/API-Censo-2022",
        documentacao: {
            problema: "Os dados do censo de São José dos Campos vêm em formatos brutos e complexos, o que dificulta analisar a população sem cruzar planilhas manualmente.",
            solucao: "Sistema web que apresenta os dados em gráficos (população por região, taxa de crescimento e pirâmides etárias de 2010 e 2022). Fui responsável pelo design no Figma, pelo front-end e pela migração para Flask.",
            metodologia: "Trabalho em equipe na disciplina da FATEC, seguindo os requisitos do professor Fernando Masanori Ashikaga, com protótipo no Figma antes da codificação.",
            desafios: "A estrutura estática dificultava atualizar os dados. Migrei o projeto para Flask, reorganizando pastas e rotas.",
            resultados: "Aplicação publicada online, permitindo explorar os dados do censo de forma visual.",
            hardSkills: [
                { nome: "Figma", texto: "Design visual e protótipos das telas antes da codificação." },
                { nome: "HTML5, CSS3, Bootstrap e Tailwind", texto: "Codificação do front-end das telas." },
                { nome: "Python e Flask", texto: "Migração do site estático para Flask, com reestruturação de pastas e rotas." },
                { nome: "JavaScript e Git", texto: "Interações da página e versionamento do código." }
            ],
            softSkills: [
                { nome: "Resolução de problemas", texto: "Percebi que a estrutura estática dificultava a atualização dos dados do censo. Analisei as opções e tomei a iniciativa de migrar o projeto para Flask." },
                { nome: "Trabalho em equipe", texto: "O projeto foi feito em equipe, na disciplina da FATEC, seguindo os requisitos definidos pelo professor, com o protótipo no Figma pronto antes da codificação." }
            ]
        }
    },
    {
        nome: "Urban Store",
        contexto: "Projeto individual",
        descricao: "Site institucional responsivo sobre urbanismo e desigualdade social, publicado na Vercel.",
        imagem: "img/Projeto1.png",
        altImagem: "Tela inicial do projeto Urban Store, com foto aérea de uma avenida e o título Decifrando o Brasil através de suas cidades",
        tecnologias: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Git"],
        linkSite: "https://urbans-phi.vercel.app/",
        linkRepositorio: null,
        documentacao: {
            problema: "O debate sobre urbanismo costuma ficar restrito a textos acadêmicos de difícil acesso, e o cidadão comum não encontra essa informação de forma simples.",
            solucao: "Site informativo e responsivo sobre urbanismo e desigualdade social, feito por mim com HTML, CSS e Bootstrap, com leitura fácil em celular e computador.",
            metodologia: "Desenvolvimento individual por etapas: estrutura, estilo, responsividade e publicação, com versionamento no Git.",
            desafios: "Manter o layout organizado e legível em diferentes tamanhos de tela, trabalhando sozinho.",
            resultados: "Site publicado e acessível online na Vercel.",
            hardSkills: [
                { nome: "HTML5 e CSS3", texto: "Estrutura e estilo das páginas (autonomia)." },
                { nome: "Bootstrap", texto: "Layout responsivo para celular e computador (autonomia)." },
                { nome: "JavaScript, Git e Vercel", texto: "Interações da página, versionamento e publicação online." }
            ],
            softSkills: [
                { nome: "Aprendizado contínuo", texto: "Busquei desenvolver minhas competências em front-end criando, de forma totalmente autônoma, uma interface responsiva, organizada e fluida." },
                { nome: "Organização", texto: "Por ser um projeto individual, dividi o trabalho em etapas: estrutura, estilo, responsividade e publicação." }
            ]
        }
    },
    {
        nome: "Aerocode CLI",
        contexto: "Akaer — 2º Semestre (2026-1) / Avaliação Individual",
        descricao: "MVP em linha de comando (CLI) para gestão de produção aeronáutica com controle de acesso por papéis (RBAC).",
        imagem: null,
        tecnologias: ["TypeScript", "Node.js", "Git"],
        linkSite: null,
        linkRepositorio: null,
        documentacao: {
            problema: "Na produção aeronáutica, permissões mal controladas geram acessos indevidos a informações sensíveis e dificultam a auditoria das ações de cada funcionário.",
            solucao: "MVP em Node.js e TypeScript que controla o acesso dos colaboradores por perfil (RBAC). Programei a autenticação, a autorização e a validação de credenciais pelo terminal.",
            metodologia: "Desenvolvimento individual de um MVP, entregue na Avaliação Individual 1.",
            desafios: "Montar a hierarquia de permissões sem banco de dados, usando objetos em memória, de forma leve e direta.",
            resultados: "MVP funcional entregue na Avaliação Individual 1, com login pelo terminal e restrição de acesso por perfil.",
            hardSkills: [
                { nome: "TypeScript e Node.js", texto: "Lógica de autenticação, autorização e validação de credenciais pelo terminal (autonomia)." },
                { nome: "Controle de acesso (RBAC)", texto: "Hierarquia de permissões por perfil, feita com objetos em memória, sem banco de dados." },
                { nome: "Git", texto: "Versionamento do MVP (autonomia)." }
            ],
            softSkills: [
                { nome: "Pensamento crítico", texto: "Precisei estruturar a hierarquia de permissões sem usar um banco de dados complexo. Analisei os cenários de uso e projetei uma lógica baseada em objetos em memória, leve e direta, que atendeu aos requisitos da Avaliação Individual 1." },
                { nome: "Autonomia", texto: "Projeto individual: programei sozinho as rotas de acesso, os perfis de usuário e a validação de credenciais." }
            ]
        }
    }
];

// ==========================================================================
// 3. FUNÇÃO PARA GERAR OS CARDS DE PROJETOS NA TELA
// =========================================================================
function renderizarProjetos() {
    const container = document.getElementById("lista-projetos");
    if (!container) return;

    container.innerHTML = "";

    projetos.forEach((projeto) => {
        const badgesTecnologias = projeto.tecnologias
            .map((tec) => `<span class="badge text-bg-secondary me-1 mb-1">${tec}</span>`)
            .join("");

        let botaoRepositorio = "";
        if (projeto.linkRepositorio) {
            botaoRepositorio = projeto.linkRepositorio.startsWith("TODO:")
                ? `<span class="badge text-bg-warning text-dark text-wrap text-start p-2">${projeto.linkRepositorio}</span>`
                : `<a href="${projeto.linkRepositorio}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-sm">
                       <i class="fab fa-github me-1"></i>Repositório
                   </a>`;
        }

        const botaoSite = projeto.linkSite
            ? `<a href="${projeto.linkSite}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                   <i class="fas fa-globe me-1"></i>Ver Site
               </a>`
            : "";

        const doc = projeto.documentacao;

        const itensHardSkills = doc.hardSkills
            .map((skill) => `<li><strong>${skill.nome}:</strong> ${skill.texto}</li>`)
            .join("");

        const itensSoftSkills = doc.softSkills
            .map((skill) => `<li><strong>${skill.nome}:</strong> ${skill.texto}</li>`)
            .join("");

        const blocoImagem = projeto.imagem
            ? `<img
                    src="${projeto.imagem}"
                    alt="${projeto.altImagem}"
                    class="projeto-img"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                >
                <div class="placeholder-imagem" style="display: none;">
                    <i class="fas fa-image fa-2x mb-2"></i>
                    <span>TODO: adicionar print do projeto (${projeto.imagem})</span>
                </div>`
            : "";

        container.innerHTML += `
            <div class="col-md-6">
                <div class="card card-projeto h-100">
                    ${blocoImagem}

                    <div class="card-body d-flex flex-column text-start">
                        <small class="text-muted mb-1">${projeto.contexto}</small>
                        <h3 class="h5 card-title fw-bold">${projeto.nome}</h3>
                        <p class="card-text text-secondary">${projeto.descricao}</p>

                        <div class="mb-3">
                            <small class="d-block fw-semibold text-muted mb-1">Tecnologias utilizadas:</small>
                            ${badgesTecnologias}
                        </div>

                        <details class="doc-detalhes mb-3">
                            <summary>Ver documentação do projeto</summary>
                            <div class="mt-2 small text-secondary bg-light p-3 rounded-3 border">
                                <p class="mb-2"><strong>Problema identificado:</strong> ${doc.problema}</p>
                                <p class="mb-2"><strong>Solução desenvolvida:</strong> ${doc.solucao}</p>
                                <p class="mb-2"><strong>Metodologia aplicada:</strong> ${doc.metodologia}</p>
                                <p class="mb-2"><strong>Desafios técnicos:</strong> ${doc.desafios}</p>
                                <p class="mb-2"><strong>Resultados obtidos:</strong> ${doc.resultados}</p>
                                <p class="mb-1 fw-semibold">Hard skills aplicadas</p>
                                <ul class="mb-2 ps-3">${itensHardSkills}</ul>
                                <p class="mb-1 fw-semibold">Soft skills desenvolvidas</p>
                                <ul class="mb-0 ps-3">${itensSoftSkills}</ul>
                            </div>
                        </details>

                        <div class="mt-auto d-flex flex-wrap gap-2 align-items-center">
                            ${botaoSite}
                            ${botaoRepositorio}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    definirSaudacao();
    renderizarProjetos();
});
