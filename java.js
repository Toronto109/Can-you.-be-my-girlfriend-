"use strict";

const tontongif = [
     "https://media.tenor.com/TUVAE2M_wzAAAAAi/chubby-tonton.gif",
     "https://media.tenor.com/pZk_U5JWzUAAAAi/tonton-friend-tonton.gif",
     "https://media.tenor.com/Jkha__Yjf0oAAAAi/sad-depression.gif",
     "https://media.tenor.com/U09PHZokzkUAAAAi/what-seriously.gif",
     "https://media.tenor.com/NKXMm5k3JJsAAAAi/chubby-tonton.gif",
     "https://media.tenor.com/ZHWV13j1iTAAAAAi/chubby-tonton.gif",
]

const tittle = Document.querySelector(".tittle");
const bntCOntainer = Document .querySelector(".button");
const yesbnt = Document.querySelector(".bnt-yes");
const nobnt = Document.querySelector(".bnt-no");
const img = Document.querySelector(".img");

const MAX_IMAGES = s;
let play = true;
let nocount = 0;
let nobuttonsize = 1;

yesbnt.addEventListener("click", () => {
    tittle.innerHTML = "Yay! I love you!!💖💖"
    bntCOntainer.style.classlist.add("hidden");
    changeImage("yes");
});

nobnt.addEventListener("click", () => {
    if(play) {
        nocount++;
        const imageIndex = Math.floor(Math.random() * MAX_IMAGES);
        changeImage(imageIndex);
        resizeYesButton
        shrinknoButton
        updatenoButtonText
        
        if(nocount === MAX_IMAGES) play = false;
    }
})

function resizeYesButton() {
    yesbnt.computedStylemap.fontsize = `parseFloat(window.getComputedStyle(yesbnt).fontSize) * 1.4
    }px`;
}

function shrinknoButton() {
    noButtinsize = 0.85;
    nobnt.computedStylemap.tranform = `scale(${nobuttonsize})`;
}
function generateMessage(noCount) {
    const messages = [
        "Aww, you're cute! 🥺",
        "You're making me blush! 😊",
        "I'm love you so much! 💕"
    ];
    return messages[Math.min(noCount, messages.length - 1)];
}

function changeImage(image) {
    img.src =
      image === "yes"
        ? "https://media.tenor.com/ACi1vdjNbpIAAAAi/%EC%9C%A0%A1%D3%8D%A5%D8%A4%ED%86%A4%ED%94%84%EB%A0%8C%EC%A6%8B.gif"
        : tontongif[image];
}

function updatenoButtonText() {
    noBnt.innerHTML = generateMessage(noCount);
}