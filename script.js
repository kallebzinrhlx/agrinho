const game = document.getElementById("game");
const player = document.getElementById("player");

let score = 0;
let life = 5;

let playerX = 380;

const scoreText = document.getElementById("score");
const lifeText = document.getElementById("life");

document.addEventListener("keydown",(e)=>{

    if(e.key=="ArrowLeft"){
        playerX-=25;
    }

    if(e.key=="ArrowRight"){
        playerX+=25;
    }

    if(playerX<0) playerX=0;
    if(playerX>760) playerX=760;

    player.style.left=playerX+"px";

    if(e.code=="Space"){
        shoot();
    }

});

function shoot(){

    const bullet=document.createElement("div");
    bullet.className="bullet";
    bullet.innerHTML="💧";

    bullet.style.left=(playerX+15)+"px";
    bullet.style.bottom="45px";

    game.appendChild(bullet);

    let pos=45;

    const timer=setInterval(()=>{

        pos+=10;

        bullet.style.bottom=pos+"px";

        const enemies=document.querySelectorAll(".enemy");
        enemies.forEach(enemy=>{

            if(hit(bullet,enemy)){
                score++;
                scoreText.innerHTML=score;
                enemy.remove();
                bullet.remove();
                clearInterval(timer);
            }

        });

        const goods=document.querySelectorAll(".good");

        goods.forEach(good=>{

            if(hit(bullet,good)){
                life--;
                lifeText.innerHTML=life;
                good.remove();
                bullet.remove();
                clearInterval(timer);

                if(life<=0){
                    alert("Fim de jogo!");
                    location.reload();
                }

            }

        });

        if(pos>500){
            bullet.remove();
            clearInterval(timer);
        }

    },20);

}

function spawnEnemy(){

    const enemy=document.createElement("div");

    if(Math.random()<0.75){
        enemy.className="enemy";
        enemy.innerHTML="🐛";
    }else{
        enemy.className="good";
        enemy.innerHTML="🐝";
    }

    enemy.style.left=Math.random()*760+"px";
    enemy.style.top="0px";

    game.appendChild(enemy);

    let top=0;

    const timer=setInterval(()=>{

        top+=3;

        enemy.style.top=top+"px";

        if(top>470){

            if(enemy.className=="enemy"){
                life--;
                lifeText.innerHTML=life;
            }

            enemy.remove();
            clearInterval(timer);

            if(life<=0){
                alert("Fim de jogo!");
                location.reload();
            }

        }

    },30);

}

setInterval(spawnEnemy,900);

function hit(a,b){

    const r1=a.getBoundingClientRect();
    const r2=b.getBoundingClientRect();

    return !(
        r1.top>r2.bottom||
        r1.bottom<r2.top||
        r1.left>r2.right||
        r1.right<r2.left
    );

}