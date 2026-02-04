// --- DADOS DE EXEMPLO (GERAL/TOTAL) ---
const salesData = [
    { pos: 1, name: 'Everton', initials: 'EV', points: 62.53, smm: 64.53, vct: 0, litrosVendidos: 19348, anc: 0, npca: 0, prosp: 0, erf: 2, visits: 0 },
    { pos: 2, name: 'Anderson', initials: 'AN', points: 60.03, smm: 58.03, vct: 0, litrosVendidos: 24662, anc: 0, npca: 4.5, prosp: 0.5, erf: 3, visits: 0 },
    { pos: 3, name: 'Viviane', initials: 'VI', points: 51.60, smm: 53.10, vct: 0, litrosVendidos: 2059, anc: 0, npca: 0, prosp: 0.5, erf: 2, visits: 0 },
    { pos: 4, name: 'Fernando', initials: 'FE', points: 45.80, smm: 43.30, vct: 0, litrosVendidos: 12990, anc: 0, npca: 4.5, prosp: 0, erf: 2, visits: 0 },
    { pos: 5, name: 'Giovanni', initials: 'GI', points: 43.62, smm: 39.12, vct: 0, litrosVendidos: 30908, anc: 0, npca: 4.5, prosp: 0, erf: 0, visits: 0 },
    { pos: 6, name: 'Aécio', initials: 'AE', points: 41.83, smm: 41.33, vct: 0.5, litrosVendidos: 2335, anc: 0, npca: 0, prosp: 0, erf: 0, visits: .5 },
    { pos: 7, name: 'Michael', initials: 'MC', points: 35.78, smm: 35.28, vct: 0.5, litrosVendidos: 6880, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0.5 },
    { pos: 8, name: 'Esequiel', initials: 'ES', points: 30.24, smm: 26.24, vct: 0, litrosVendidos: 19680, anc: 1.5, npca: 4.5, prosp: 0, erf: 2, visits: 0 },
    { pos: 9, name: 'Luiz', initials: 'LU', points: 30.24, smm: 30.24, vct: 0, litrosVendidos: 36762, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 10, name: 'Airton', initials: 'AI', points: 25.28, smm: 25.28, vct: 0, litrosVendidos: 12742, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 11, name: 'Reinaldo', initials: 'RE', points: 13.15, smm: 6.95, vct: 3.5, litrosVendidos: 396, anc: 0.2, npca: 0, prosp: 2.5, erf: 0, visits: 3.5 },
    { pos: 12, name: 'Welter', initials: 'WE', points: 11.34, smm: 13.14, vct: 0, litrosVendidos: 1150, anc: 0.2, npca: 0, prosp: 0, erf: 2, visits: 0 },
];
    

// --- DADOS MENSAIS ---
// NOTA: Os dados abaixo são independentes. Preencha cada mês conforme necessário.

// JANEIRO
const januaryData = [
    { pos: 1, name: 'Everton', initials: 'EV', points: 62.53, smm: 64.53, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 2, visits: 0 },
    { pos: 2, name: 'Anderson', initials: 'AN', points: 60.03, smm: 58.03, vct: 0, anc: 0, npca: 4.5, prosp: 0.5, erf: 3, visits: 0 },
    { pos: 3, name: 'Viviane', initials: 'VI', points: 51.60, smm: 53.10, vct: 0, anc: 0, npca: 0, prosp: 0.5, erf: 2, visits: 0 },
    { pos: 4, name: 'Fernando', initials: 'FE', points: 45.80, smm: 43.30, vct: 0, anc: 0, npca: 4.5, prosp: 0, erf: 2, visits: 0 },
    { pos: 5, name: 'Giovanni', initials: 'GI', points: 43.62, smm: 39.12, vct: 0, anc: 0, npca: 4.5, prosp: 0, erf: 0, visits: 0 },
    { pos: 6, name: 'Aécio', initials: 'AE', points: 41.83, smm: 41.33, vct: 0.5, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 7, name: 'Michael', initials: 'MC', points: 35.78, smm: 35.28, vct: 0.5, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 8, name: 'Esequiel', initials: 'ES', points: 30.24, smm: 26.24, vct: 0, anc: 1.5, npca: 4.5, prosp: 0, erf: 2, visits: 0 },
    { pos: 9, name: 'Luiz', initials: 'LU', points: 30.24, smm: 30.24, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 10, name: 'Airton', initials: 'AI', points: 25.28, smm: 25.28, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 11, name: 'Reinaldo', initials: 'RE', points: 13.15, smm: 6.95, vct: 3.5, anc: 0.2, npca: 0, prosp: 2.5, erf: 0, visits: 0 },
    { pos: 12, name: 'Welter', initials: 'WE', points: 11.34, smm: 13.14, vct: 0, anc: 0.2, npca: 0, prosp: 0, erf: 2, visits: 0 },
];
// Ordena e atualiza posição
januaryData.sort((a, b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

// FEVEREIRO
const februaryData = [
    { pos: 1, name: 'Airton', initials: 'AI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 2, name: 'Luiz', initials: 'LU', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 3, name: 'Michael', initials: 'MI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 4, name: 'Viviane', initials: 'VI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 5, name: 'Esequiel', initials: 'ES', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 6, name: 'Fernando', initials: 'FE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 7, name: 'Aécio', initials: 'AE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 8, name: 'Everton', initials: 'EV', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 9, name: 'Giovanni', initials: 'GI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 10, name: 'Anderson', initials: 'AN', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 11, name: 'Welter', initials: 'WE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 12, name: 'Reinaldo', initials: 'RE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
];
februaryData.sort((a, b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

// MARÇO (Criado array independente)
const marchData = salesData.map(v => ({...v, points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0}));
marchData.sort((a,b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

// ABRIL (Criado array independente)
const aprilData = salesData.map(v => ({...v, points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0}));
aprilData.sort((a,b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

// MAIO (Criado array independente)
const mayData = salesData.map(v => ({...v, points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0}));
mayData.sort((a,b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

// JUNHO (Criado array independente)
const juneData = salesData.map(v => ({...v, points: 0, smm: 0, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0}));
juneData.sort((a,b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

// --- LÓGICA DE NAVEGAÇÃO ENTRE PÁGINAS ---
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

function showPage(pageId) {
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId)?.classList.add('active');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
    window.scrollTo(0, 0);
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = e.target.dataset.page;
        showPage(pageId);
    });
});

// --- FUNÇÕES PARA RENDERIZAR CONTEÚDO DINÂMICO ---
function formatNumber(num) {
    return num.toLocaleString('pt-BR');
}

function renderTables() {
    const fullTableBody = document.getElementById('full-table-body');
    if (!fullTableBody) return;
    fullTableBody.innerHTML = '';

    salesData.forEach(v => {
        let statusIndicator = '';
        if (v.pos === 1) {
            statusIndicator = '<i class="fas fa-crown text-yellow-500" title="Líder do Campeonato"></i>';
        } else if (v.pos === 2 || v.pos === 3) {
            statusIndicator = '<span class="w-3 h-3 bg-brand-blue rounded-full inline-block" title="Bom desempenho"></span>';
        } else if (v.pos >= 10) {
            statusIndicator = '<span class="w-3 h-3 bg-red-500 rounded-full inline-block" title="Zona de Risco"></span>';
        } else {
            statusIndicator = '<span class="w-3 h-3 bg-yellow-400 rounded-full inline-block" title="Zona de Alerta"></span>';
        }

        const crestClass = v.pos === 1 ? 'leader-crest' : '';
        fullTableBody.innerHTML += `
            <tr class="border-b hover:bg-gray-100">
                <td class="p-3 text-center font-bold">
                    <div class="flex items-center justify-center space-x-2"><span>${v.pos}</span>${statusIndicator}</div>
                </td>
                <td class="p-3 flex items-center space-x-3">
                    <div class="crest ${crestClass}">${v.initials}</div> <span>${v.name}</span>
                </td>
                <td class="p-3 text-center font-bold">${v.points}</td>
                <td class="p-3 text-center">${v.smm}</td>
                <td class="p-3 text-center">${formatNumber(v.vct)}</td>
                <td class="p-3 text-center">${v.anc}</td>
                <td class="p-3 text-center">${v.npca}</td>
                <td class="p-3 text-center">${v.prosp}</td>
                <td class="p-3 text-center">${v.erf}</td>
            </tr>
        `;
    });
}

function renderMonthlyTables() {
    const renderMonth = (data, tableBodyId) => {
        const tableBody = document.getElementById(tableBodyId);
        if (!tableBody) return;
        tableBody.innerHTML = '';
        data.forEach(v => {
            const crestClass = v.pos === 1 ? 'leader-crest' : '';
            tableBody.innerHTML += `
                <tr class="border-b hover:bg-gray-100">
                    <td class="p-3 text-center font-bold">${v.pos}</td>
                    <td class="p-3 flex items-center space-x-3">
                        <div class="crest ${crestClass}">${v.initials}</div> <span>${v.name}</span>
                    </td>
                    <td class="p-3 text-center font-bold">${v.points}</td>
                    <td class="p-3 text-center">${v.smm}</td>
                    <td class="p-3 text-center">${formatNumber(v.vct)}</td>
                    <td class="p-3 text-center">${v.anc}</td>
                    <td class="p-3 text-center">${v.npca}</td>
                    <td class="p-3 text-center">${v.prosp}</td>
                    <td class="p-3 text-center">${v.erf}</td>
                </tr>
            `;
        });
    };

    // Renderiza Janeiro a Junho com os novos IDs e arrays
    renderMonth(januaryData, 'january-table-body');
    renderMonth(februaryData, 'february-table-body');
    renderMonth(marchData, 'march-table-body');
    renderMonth(aprilData, 'april-table-body');
    renderMonth(mayData, 'may-table-body');
    renderMonth(juneData, 'june-table-body');
}

function renderScorers() {
    const topSellersList = document.getElementById('top-sellers-list');
    const topNewClientsList = document.getElementById('top-new-clients-list');
    const topVisitsList = document.getElementById('top-visits-list');
    if (!topSellersList || !topNewClientsList || !topVisitsList) return;

    topSellersList.innerHTML = '';
    topNewClientsList.innerHTML = '';
    topVisitsList.innerHTML = '';
    
    const createRankItem = (rank, name, value, unit = '') => `
        <div class="flex items-center bg-gray-100 p-2 rounded-md">
            <span class="font-bold text-lg w-8">${rank}.</span>
            <div class="flex-grow font-semibold">${name}</div>
            <div class="font-bold text-blue-600">${formatNumber(value)} ${unit}</div>
        </div>`;

    [...salesData].sort((a, b) => b.litrosVendidos - a.litrosVendidos).slice(0, 3)
    .forEach((v, i) => topSellersList.innerHTML += createRankItem(i + 1, v.name, v.litrosVendidos, 'L'));
    
    [...salesData].sort((a, b) => b.anc - a.anc).slice(0, 3)
        .forEach((v, i) => topNewClientsList.innerHTML += createRankItem(i + 1, v.name, v.anc));

    [...salesData].sort((a, b) => b.visits - a.visits).slice(0, 3)
        .forEach((v, i) => topVisitsList.innerHTML += createRankItem(i + 1, v.name, v.visits));
}

// --- INICIALIZAÇÃO DO SCRIPT ---
document.addEventListener('DOMContentLoaded', () => {
    // Atualiza o ano no rodapé
    const yearSpan = document.getElementById('current-year');
    if(yearSpan) yearSpan.textContent = new Date().getFullYear();

    showPage('home');
    renderTables();
    renderScorers();
    renderMonthlyTables();
});

// --- LÓGICA DO PRELOADER ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 750);
    }
});

// --- LÓGICA DA ANIMAÇÃO DO JOGADOR ---
const playerAnimation = document.getElementById('animation-container');
if(playerAnimation) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            playerAnimation.style.opacity = '1';
        } else {
            playerAnimation.style.opacity = '0';
        }
    });
    playerAnimation.style.opacity = '0';
    playerAnimation.style.transition = 'opacity 0.5s ease-in-out';
}