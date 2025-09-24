const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

const jump = () => { //arrow function - função anônima (deixa o código mais limpo)
    mario.classList.add('jump');
    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500); //pular depois de meio segundo
}

const loop = setInterval(() => {
    console.log('loop');


    const pipePosition = pipe.offsetLeft; //pega a distância do cano até a esquerda da tela
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', ''); //window... lê no css a distância do mario até o chão; replace tira o pixel do valor - passar acima do cano pra não morrer;

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) { //verificar a colisão do mario com o cano

        pipe.style.animation = 'none'; //vai parar - none = não/nada - se não desligar o cano continua passando mesmo com o mario morrendo
        pipe.style.left = `${pipePosition}px`; //cifão ($) puxa variável - define o left do cano (o que se movimenta é o cenário)

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`; // mario vai parar onde ele relou no cano

        mario.src = '../imagens/game-over.png'; //.. = volta uma pasta e troca a imagem para o mario perdendo
        mario.style.width = '75px'; //define a largura da imagem para 75px
        mario.style.marginLeft = '50px'; //margem a esquerda de 50px - corrigir a imagem para não ficar do outro lado da tela

        clearInterval(loop);
    }
}, 10);

document.addEventListener('keydown', jump);
