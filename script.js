// ================================
// BIRTHDAY WEBSITE - TASYA
// ================================

let currentPage = 1;
let typingRunning = false;

// ================================
// PINDAH HALAMAN
// ================================

function nextPage(page){

    // sembunyikan semua page
    document.querySelectorAll(".page").forEach(item=>{

        item.classList.remove("active");

    });

    // pause semua video
    document.querySelectorAll("video").forEach(video=>{

        video.pause();
        video.currentTime = 0;

    });

    // tampilkan page baru
    const activePage = document.getElementById("page"+page);

    activePage.classList.add("active");

    currentPage = page;

    // Ganti judul tab browser
    if(page === 2){

    document.title = "Happy Birthday Tasya!!";

    }

    // play video pada page aktif
    const video = activePage.querySelector("video");

    if(video){

        video.play();

    }

    // typing khusus page 2
    if(page===2){

        startTyping();

    }

}

// ================================
// TYPING EFFECT
// ================================

function startTyping(){

    if(typingRunning) return;

    typingRunning = true;

    const text =

`cieeeee... 🥳

ultah ni yee!!

happy 17th days

tambah dewasa dong jadinya kwkwkwk

langsung buat ktp biar ga jadi bocil 😎`;

    const target = document.getElementById("typing");

    target.innerHTML="";

    let i = 0;

    const speed = 35;

    const interval = setInterval(()=>{

        target.innerHTML += text.charAt(i);

        i++;

        if(i>=text.length){

            clearInterval(interval);

        }

    },speed);

}

// ================================
// CONFETTI
// ================================

function celebrate(){

    confetti({

        particleCount:250,

        spread:120,

        origin:{y:0.6}

    });

    setTimeout(()=>{

        nextPage(5);

    },700);

}

// ================================
// ENTER
// ================================

document.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        if (currentPage === 1) {

            nextPage(2);

        }

        else if (currentPage === 2) {

            nextPage(3);

        }

        else if (currentPage === 3) {

            nextPage(4);

        }

        else if (currentPage === 4) {

            celebrate();

        }

        else if (currentPage === 5) {

            // Fade Out
            document.body.style.transition = "opacity .8s";
            document.body.style.opacity = "0";

            setTimeout(() => {

                nextPage(6);

                // Fade In
                document.body.style.opacity = "1";

            }, 800);

        }

    }

});

// ================================
// LOAD
// ================================

window.onload=()=>{

    document.body.style.opacity=0;

    setTimeout(()=>{

        document.body.style.transition="1s";

        document.body.style.opacity=1;

    },200);

};