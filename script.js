const slider=document.querySelector('.gallery');
if(slider){
const leftBtn=document.querySelector('.left');
const rightBtn=document.querySelector('.right');

let isDown=false,startX,scrollLeft;

// DRAG
slider.addEventListener('mousedown',(e)=>{
isDown=true;
startX=e.pageX-slider.offsetLeft;
scrollLeft=slider.scrollLeft;
});

slider.addEventListener('mouseup',()=>isDown=false);
slider.addEventListener('mouseleave',()=>isDown=false);

slider.addEventListener('mousemove',(e)=>{
if(!isDown) return;
e.preventDefault();
const x=e.pageX-slider.offsetLeft;
const walk=(x-startX)*2;
slider.scrollLeft=scrollLeft-walk;
});

// TOUCH
slider.addEventListener('touchstart',(e)=>{
startX=e.touches[0].pageX;
scrollLeft=slider.scrollLeft;
});

slider.addEventListener('touchmove',(e)=>{
const x=e.touches[0].pageX;
const walk=(x-startX)*2;
slider.scrollLeft=scrollLeft-walk;
});

// BUTTON
rightBtn.addEventListener('click',()=>slider.scrollLeft+=320);
leftBtn.addEventListener('click',()=>slider.scrollLeft-=320);

}

// LIGHTBOX
(function(){
const imgs=[...document.querySelectorAll('.gallery img')];
const lb=document.getElementById('lightbox');
if(!lb||!imgs.length) return;
const big=document.getElementById('lb-img');
let cur=0,moved=false;
const gal=document.querySelector('.gallery');
gal.addEventListener('mousedown',()=>moved=false);
gal.addEventListener('mousemove',()=>moved=true);
function show(i){cur=(i+imgs.length)%imgs.length;big.src=imgs[cur].src;big.alt=imgs[cur].alt;}
function open(i){show(i);lb.classList.add('open');lb.setAttribute('aria-hidden','false');}
function close(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');}
imgs.forEach((im,i)=>im.addEventListener('click',()=>{if(!moved)open(i);}));
lb.querySelector('.lb-close').onclick=close;
lb.querySelector('.lb-prev').onclick=()=>show(cur-1);
lb.querySelector('.lb-next').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)close();});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
})();

// REVEAL
function reveal(){
document.querySelectorAll('.reveal').forEach(el=>{
if(el.getBoundingClientRect().top<window.innerHeight-100){
el.classList.add('active');
}
});
}
window.addEventListener('scroll',reveal);
reveal();

// LOADING SCREEN HANDLER
window.addEventListener('load', () => {
    const loader = document.getElementById('loader-wrapper');
    
    // Memberikan sedikit delay 1 detik agar animasi terlihat sebentar
    setTimeout(() => {
        loader.classList.add('loader-hidden');
    }, 1500); 
});

// ===== DAFTARKAN SERVICE WORKER (biar bisa di-install & tampil logo di Layar Utama) =====
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/service-worker.js").catch((err) => {
            console.log("Service worker gagal didaftarkan:", err);
        });
    });
}
