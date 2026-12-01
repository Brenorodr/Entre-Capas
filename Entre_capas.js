

/*-----------------------------------------------------SETA SCROLL-------------------------------------------------------------*/
function button_acess(){
    let bloco=document.getElementById("acess_block");
    bloco.classList.toggle("mostrar");
}

document.getElementById("acess_button").addEventListener("click",button_acess);

/*----------------------------------------------------TAMANHO DO TEXTO------------------------------------------------------------*/

let escala=100
const escala_padrao=100;
const incremento=20;
const tamanho_min=100;
const tamanho_max=200;
const elemento=document.documentElement;

function tamanho(nova_escala){
    escala=Math.min(Math.max(nova_escala,tamanho_min),tamanho_max);
    elemento.style.fontSize=`${escala}%`
} 

document.getElementById("aumentar").addEventListener("click",()=>{tamanho(escala+incremento);});

document.getElementById("diminuir").addEventListener("click",()=>{tamanho(escala-incremento);});

document.getElementById("resetar").addEventListener("click",()=>{tamanho(escala_padrao);});

/*----------------------------------------------------------TEMA--------------------------------------------------------*/

const botao_tema=document.getElementById("button_tema")

function aplicar_tema(tema){
    if (tema==="escuro"){
        elemento.setAttribute("data-tema","escuro");
        botao_tema.textContent="Alternar para claro";
    } else{
        elemento.setAttribute("data-tema","claro")
        botao_tema.textContent="Alternar para escuro";
    }

}

botao_tema.addEventListener("click",()=>{
    const tema_salvo=elemento.getAttribute("data-tema")
    if (tema_salvo==="escuro"){
        aplicar_tema("claro")
    }else{
        aplicar_tema("escuro")
    }

});

/*--------------------------------------------------------------------------------*/

const livros = document.querySelectorAll('.button_display');

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada, index) => {

        if (entrada.isIntersecting) {

            setTimeout(() => {
                entrada.target.classList.add('aparecer');
            }, index * 150);

            observador.unobserve(entrada.target);
        }

    });

}, {
    threshold: 0.2
});

livros.forEach(livro => {
    observador.observe(livro);
});

// ROLAGEM DOS LIVROS



// MENU HAMBURGUER — TABLETS E CELULARES
const botaoHamburguer = document.getElementById('button_hamburguer');
const menuMobile = document.getElementById('menu_mobile');

if (botaoHamburguer && menuMobile) {
    function fecharMenuMobile() {
        menuMobile.classList.remove('aberto');
        botaoHamburguer.setAttribute('aria-expanded', 'false');
        botaoHamburguer.setAttribute('aria-label', 'Abrir menu');
        menuMobile.setAttribute('aria-hidden', 'true');
        botaoHamburguer.querySelector('.material-icons').textContent = 'menu';
    }

    botaoHamburguer.addEventListener('click', () => {
        const estaAberto = menuMobile.classList.toggle('aberto');

        botaoHamburguer.setAttribute('aria-expanded', String(estaAberto));
        botaoHamburguer.setAttribute('aria-label', estaAberto ? 'Fechar menu' : 'Abrir menu');
        menuMobile.setAttribute('aria-hidden', String(!estaAberto));
        botaoHamburguer.querySelector('.material-icons').textContent = estaAberto ? 'close' : 'menu';
    });

    menuMobile.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', fecharMenuMobile);
    });

    document.addEventListener('click', (evento) => {
        if (!menuMobile.contains(evento.target) && !botaoHamburguer.contains(evento.target)) {
            fecharMenuMobile();
        }
    });

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') fecharMenuMobile();
    });
}

// BARRA DE PESQUISA — CATÁLOGO CARREGADO DO JSON
const campoPesquisa = document.getElementById('barra_pesquisa');
const botaoPesquisa = document.getElementById('button_pesquisa');
const areaResultados = document.getElementById('resultados_pesquisa');

let catalogoLivros = [];

function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

async function carregarLivros() {
    try {
        const resposta = await fetch('Dados/livros.json');

        if (!resposta.ok) {
            throw new Error(`Não foi possível carregar o catálogo (${resposta.status}).`);
        }

        catalogoLivros = await resposta.json();
    } catch (erro) {
        console.error('Erro ao carregar os livros:', erro);
    }
}

function pesquisarLivros() {
    if (!campoPesquisa || !areaResultados) return;

    const termo = normalizarTexto(campoPesquisa.value);
    areaResultados.replaceChildren();

    if (!termo) {
        areaResultados.classList.remove('visivel');
        return;
    }

    const encontrados = catalogoLivros.filter((livro) => {
        const informacoes = normalizarTexto(
            `${livro.titulo} ${livro.autor} ${livro.genero}`
        );
        return informacoes.includes(termo);
    });

    if (encontrados.length === 0) {
        const mensagem = document.createElement('p');
        mensagem.className = 'mensagem_pesquisa';
        mensagem.textContent = 'Nenhum livro encontrado.';
        areaResultados.appendChild(mensagem);
    } else {
        encontrados.forEach((livro) => {
            const link = document.createElement('a');
            link.className = 'resultado_livro';
            link.href = livro.pagina;

            const titulo = document.createElement('strong');
            titulo.textContent = livro.titulo;

            const detalhes = document.createElement('span');
            detalhes.textContent = `${livro.autor} · ${livro.genero}`;

            link.append(titulo, detalhes);
            areaResultados.appendChild(link);
        });
    }

    areaResultados.classList.add('visivel');
}

if (campoPesquisa && areaResultados) {
    campoPesquisa.addEventListener('input', pesquisarLivros);

    campoPesquisa.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter') {
            evento.preventDefault();
            pesquisarLivros();
        }

        if (evento.key === 'Escape') {
            campoPesquisa.value = '';
            pesquisarLivros();
            areaResultados.classList.remove('visivel');
        }
    });

    if (botaoPesquisa) {
        botaoPesquisa.addEventListener('click', pesquisarLivros);
    }

    document.addEventListener('click', (evento) => {
        if (!evento.target.closest('.container_pesquisa')) {
            areaResultados.classList.remove('visivel');
        }
    });

    campoPesquisa.addEventListener('focus', () => {
        if (campoPesquisa.value.trim()) pesquisarLivros();
    });
}

carregarLivros();
