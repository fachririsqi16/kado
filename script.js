// =========================
// TYPING EFFECT
// =========================

const title = "Happy Birthday Najiah Alfi Rahma 🎉";

let index = 0;

function typing(){

    if(index < title.length){

        document.getElementById("typing").innerHTML += title.charAt(index);

        index++;

        setTimeout(typing,80);

    }

}

typing();


// =========================
// MUSIC CONTROL
// =========================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("playMusic");

let playing = false;


musicBtn.addEventListener("click",()=>{

    if(!playing){

        music.play();

        musicBtn.innerHTML="⏸️ Pause Musik";

        playing=true;

    }

    else{

        music.pause();

        musicBtn.innerHTML="🎵 Putar Musik";

        playing=false;

    }

});



// =========================
// OPEN GIFT
// =========================

const giftBtn=document.getElementById("giftBtn");

const letter=document.getElementById("letter");

const letterText=document.getElementById("letterText");


const message=`

Dear Najiah Alfi Rahma 


Selamat ulang tahun yang ke-19 🎂


Terima kasih sudah menjadi teman
yang luar biasa.


Semoga di umur yang baru ini,
semua langkahmu dimudahkan,
semua impianmu didekatkan,
dan selalu dikelilingi orang-orang
yang menyayangimu.


Tetap jadi Najiah yang ceria,
cerewet, baik hati  

sukses selalu untukmu, dan jangan lupa bahagia ya 

Have a wonderful birthday 🎂


`;


giftBtn.addEventListener("click",()=>{


    // tampilkan surat

    letter.classList.remove("hidden");


    // confetti

    confetti({

        particleCount:200,

        spread:120,

        origin:{
            y:.6
        }

    });



    // scroll ke surat

    letter.scrollIntoView({

        behavior:"smooth"

    });



    // efek mengetik surat

    let i=0;

    letterText.innerHTML="";


    function writeLetter(){

        if(i < message.length){

            letterText.innerHTML += message.charAt(i);

            i++;

            setTimeout(writeLetter,35);

        }

    }


    writeLetter();


});



// =========================
// WISH BOX
// =========================


const sendWish=document.getElementById("sendWish");


sendWish.addEventListener("click",()=>{


    const name=document.getElementById("name").value;

    const wish=document.getElementById("wish").value;


    const result=document.getElementById("wishResult");



    if(name==="" || wish===""){


        result.innerHTML=

        "⚠️ Isi nama dan ucapan dulu ya";


        return;


    }



    result.innerHTML=`

    <br>

    <div style="
    background:#ffffff20;
    padding:20px;
    border-radius:15px;
    ">

    💌 <b>${name}</b>

    <br><br>

    "${wish}"

    </div>

    `;



    confetti({

        particleCount:80,

        spread:80

    });



});



// =========================
// AUTO CREATE HEARTS
// =========================


function createHeart(){


    const heart=document.createElement("div");


    heart.innerHTML="❤️";


    heart.style.position="fixed";

    heart.style.bottom="-20px";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=
    Math.random()*20+15+"px";


    heart.style.animation=
    "heartUp 8s linear";


    heart.style.opacity=.6;


    document.body.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },8000);


}



setInterval(createHeart,800);



// CSS tambahan untuk heart JS

const style=document.createElement("style");

style.innerHTML=`

@keyframes heartUp{

from{

transform:translateY(0);

}

to{

transform:translateY(-120vh);

opacity:0;

}

}

`;

document.head.appendChild(style);