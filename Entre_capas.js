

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
