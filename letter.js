const message = `

**Happy Birthday, Beautiful! ❤️**

Today is a special day because it celebrates someone truly lovely and precious.

Thank you for all the smiles, laughter, kindness, and beautiful memories.

Your presence brings happiness and warmth to the people around you.

I hope this little surprise reminds you how special you are and how much you are loved.

May your life always be filled with endless happiness, beautiful moments, good health, and countless blessings.

May all your wishes come true and may you always keep smiling.

**Happy Birthday once again! 💕🎂**

❤️ Keep Smiling Forever ❤️

`;

const typedText = document.getElementById("typedText");

let index = 0;

function typeWriter(){

    if(index < message.length){
        typedText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter,40);

    }

}

typeWriter();

document.getElementById("letterNext").onclick=function(){

};



/* Floating Hearts */

const hearts=document.querySelector(".hearts");

setInterval(()=>{
    const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(5+Math.random()*5)+"s";

heart.style.fontSize=(15+Math.random()*20)+"px";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

},500);