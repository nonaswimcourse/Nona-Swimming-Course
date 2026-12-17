const slider=document.querySelector('.gallery');
let galleryMoved=false;
if(slider){
const leftBtn=document.querySelector('.slider-container .left');
const rightBtn=document.querySelector('.slider-container .right');

// DRAG (mouse). Sentuhan di HP memakai scroll bawaan browser, jadi mulus.
let isDown=false,startX=0,scrollLeft=0;
slider.addEventListener('mousedown',(e)=>{
  isDown=true;galleryMoved=false;
  startX=e.pageX;scrollLeft=slider.scrollLeft;
});
window.addEventListener('mouseup',()=>{isDown=false;slider.classList.remove('dragging');});
window.addEventListener('mousemove',(e)=>{
  if(!isDown) return;
  const dx=e.pageX-startX;
  if(Math.abs(dx)>5){galleryMoved=true;slider.classList.add('dragging');}
  if(galleryMoved){e.preventDefault();slider.scrollLeft=scrollLeft-dx;}
});

// TOMBOL PANAH (geser satu kolom)
const step=()=>{const c=slider.querySelector('.g-col');return c?c.offsetWidth+16:320;};
rightBtn&&rightBtn.addEventListener('click',()=>slider.scrollBy({left:step(),behavior:'smooth'}));
leftBtn&&leftBtn.addEventListener('click',()=>slider.scrollBy({left:-step(),behavior:'smooth'}));
}

// LIGHTBOX
(function(){
const imgs=[...document.querySelectorAll('.gallery img')];
const lb=document.getElementById('lightbox');
if(!lb||!imgs.length) return;
const big=document.getElementById('lb-img');
let cur=0;
function show(i){cur=(i+imgs.length)%imgs.length;big.src=imgs[cur].src;big.alt=imgs[cur].alt;}
function open(i){show(i);lb.classList.add('open');lb.setAttribute('aria-hidden','false');}
function close(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');}
imgs.forEach((im,i)=>im.addEventListener('click',()=>{if(!galleryMoved)open(i);}));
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
