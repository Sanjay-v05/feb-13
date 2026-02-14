function moveRandomEl(elm){
    elm.style.position ="absolute";
    elm.style.top = Math.floor(Math.random()*80 + 10) +"%";
    elm.style.left = Math.floor(Math.random()*80 + 10) +"%";
}

const moveRandom = document.querySelector("#move-random");
if(moveRandom){
    moveRandom.addEventListener("mouseenter",function(e){
        moveRandomEl(e.target);
    });
}

/* Floating Hearts */
const heartsContainer = document.querySelector(".hearts");

function createHeart(){
    if(!heartsContainer) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = ["💖","💘","💕","💗","💓"][Math.floor(Math.random()*5)];
    heart.style.left = Math.random()*100 + "vw";
    heart.style.animationDuration = Math.random()*3 + 4 + "s";
    heartsContainer.appendChild(heart);

    setTimeout(()=> heart.remove(),7000);
}

