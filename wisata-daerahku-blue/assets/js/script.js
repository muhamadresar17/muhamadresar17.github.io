// assets/js/script.js - Blue Ocean functionality
const data = [
  {id:1,title:"Pantai Senggigi",short:"Pasir putih & sunset memukau",img:"assets/img/senggigi.jpg",loc:"Lombok Barat",desc:"Pantai panjang berpasir putih, cocok untuk berenang dan menyaksikan sunset yang spektakuler.",rating:4.8,reviews:320},
  {id:2,title:"Gunung Rinjani",short:"Trekking & pemandangan danau",img:"assets/img/rinjani.jpeg",loc:"Lombok Timur",desc:"Gunung berapi dengan jalur pendakian populer dan Danau Segara Anak yang menawan.",rating:4.9,reviews:287},
  {id:3,title:"Gili Trawangan",short:"Pulau kecil tanpa kendaraan",img:"assets/img/gili.jpg",loc:"Gili Islands",desc:"Pulau tropis dengan snorkeling, diving, dan kehidupan malam santai.",rating:4.7,reviews:211},
  {id:4,title:"Desa Sade",short:"Budaya Sasak asli",img:"assets/img/budayalokal.jpg",loc:"Lombok Tengah",desc:"Desa adat yang mempertahankan tradisi, rumah adat, dan kerajinan lokal.",rating:4.6,reviews:98},
  {id:5,title:"Air Terjun Tiu Kelep",short:"Air terjun di kaki Rinjani",img:"assets/img/kelep.jpg",loc:"Senaru",desc:"Air terjun cantik tersembunyi di hutan tropis, cocok untuk trek ringan dan foto.",rating:4.9,reviews:163},
  {id:6,title:"Danau Segara Anak",short:"Danau kawah indah",img:"assets/img/anak.jpg",loc:"Rinjani",desc:"Danau kawah yang tenang, pemandangan epic untuk pendaki dan fotografer.",rating:4.8,reviews:74}
];
function q(s){return document.querySelector(s)}
function qa(s){return document.querySelectorAll(s)}
function buildHome(){ const list=q("#dest-list"); if(!list) return; list.innerHTML=""; data.slice(0,3).forEach(d=>{ const el=document.createElement("div"); el.className="card"; el.innerHTML=`<img src="${d.img}" alt="${d.title}"><div class="card-body"><h3 style="margin:0">${d.title}</h3><p class="small">${d.short}</p><div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><a class="btn" href="destinasi.html">Lihat Destinasi</a><span class="small">${d.loc}</span></div></div>`; list.appendChild(el); })}
function buildDestinations(){ const list=q("#dest-list"); if(!list) return; list.innerHTML=""; data.forEach(d=>{ const card=document.createElement("div"); card.className="card"; card.innerHTML=`<img src="${d.img}" alt="${d.title}"><div class="card-body"><h3 style="margin:0">${d.title}</h3><p class="small">${d.desc}</p><div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><a class="btn" href="detail.html?id=${d.id}">Lihat Detail</a><div style="text-align:right"><div class="rating-stars" data-id="${d.id}">${renderStars(d.rating)}</div><div class="small">${d.rating} (${d.reviews} ulasan)</div></div></div></div>`; list.appendChild(card); }); qa(".rating-stars").forEach(rs=>{ rs.addEventListener("click",e=>{ if(e.target.tagName==="SPAN"){ const val=e.target.dataset.value; alert("Anda memilih rating: " + val + " bintang (Demo)."); } }); });}
function renderStars(r){ const full=Math.round(r); let out=""; for(let i=1;i<=5;i++){ out += `<span data-value="${i}" class="${i<=full?'active':''}">★</span>` } return out;}
function loadDetail(){ const params=new URLSearchParams(location.search); const id=Number(params.get("id")||1); const d=data.find(x=>x.id===id)||data[0]; if(!q("#detail-title")) return; q("#detail-title").textContent=d.title; q("#detail-img").src=d.img; q("#detail-loc").textContent=d.loc; q("#detail-desc").textContent=d.desc; q("#estimate").textContent=`Estimasi perjalanan: ${(Math.random()*5+1).toFixed(1)} jam`; q("#weather").textContent=["Cerah","Berawan","Hujan Lokal","Bersemi","Berangin"][Math.floor(Math.random()*5)]; const stars=qa("#userRating span"); stars.forEach(s=> s.addEventListener("click", ()=> { qa("#userRating span").forEach(x=>x.classList.remove("active")); s.classList.add("active"); q("#ratingResult").textContent = `Kamu memberi rating ${s.dataset.value} bintang`; })); const form=q("#est-form"); if(form) form.addEventListener("submit", e=>{ e.preventDefault(); const jarak=Number(q("#jarak").value), tarif=Number(q("#tarif").value), transport=Number(q("#transport").value); const waktu=(jarak/40).toFixed(1); const biaya=(tarif + transport + jarak*0.5).toFixed(0); q("#est-result").textContent=`Estimasi waktu: ${waktu} jam — Estimasi biaya: Rp ${biaya}`; });}
function buildGallery(){ const g=q("#gallery"); if(!g) return; g.innerHTML=""; for(let i=1;i<=9;i++){ const img=document.createElement("img"); img.src=`assets/img/dest${i}.jpg`; img.alt=`Foto ${i}`; img.onclick=()=>openLightbox(img.src); g.appendChild(img); } qa(".gallery-grid img").forEach((im,i)=>{ if(i>2) im.style.display="none" });}
function openLightbox(src){ const lb=q("#lightbox"); q("#lightbox-img").src=src; lb.style.display="flex"; }
function closeLightbox(){ q("#lightbox").style.display="none"; }
function loadReviews(){ const key="wdk_reviews_blue"; const raw=localStorage.getItem(key); const list=raw?JSON.parse(raw):[]; const cont=q("#reviews"); if(!cont) return; cont.innerHTML=""; list.slice().reverse().forEach(r=>{ const d=document.createElement("div"); d.className="review"; d.innerHTML=`<strong>${r.name}</strong> <span class="small">(${r.rating}/5)</span><div class="small">${r.message}</div>`; cont.appendChild(d); }); }
function submitReview(e){ e.preventDefault(); const name=q("#name").value.trim(), email=q("#email").value.trim(), rating=q("#rating").value, message=q("#message").value.trim(); if(!name||!email||!message){ alert("Mohon isi Nama, Email, dan Pesan."); return; } if(!email.includes("@")){ alert("Email tidak valid"); return; } const key="wdk_reviews_blue"; const raw=localStorage.getItem(key); const list=raw?JSON.parse(raw):[]; list.push({name,email,rating:Number(rating),message,ts:Date.now()}); localStorage.setItem(key,JSON.stringify(list)); alert("Terima kasih! Ulasan Anda telah diterima."); q("#form-review").reset(); loadReviews(); }
document.addEventListener("DOMContentLoaded", ()=>{ buildHome(); buildDestinations(); buildGallery(); loadReviews(); const lb=q("#lightbox"); if(lb) lb.addEventListener("click", e=>{ if(e.target.id==="lightbox") closeLightbox(); }); const tg=q("#toggle-gallery"); if(tg) tg.addEventListener("click", ()=>{ const imgs=qa(".gallery-grid img"); const showing = imgs.every(im=> im.style.display!=="none"); imgs.forEach((im,i)=> im.style.display = showing ? (i<3?"block":"none") : "block"); tg.textContent = showing ? "Tampilkan Semua" : "Sembunyikan"; }); if(location.pathname.endsWith("detail.html")) loadDetail(); const form=q("#form-review"); if(form) form.addEventListener("submit", submitReview); });

// === Galeri Foto Wisata ===

// Array foto galeri
const galleryPhotos = [
  { src: "assets/img/senggigi.jpg", alt: "Pantai Senggigi - Lombok" },
  { src: "assets/img/kelep.jpg", alt: "Air Terjun Tiu Kelep" },
  { src: "assets/img/rinjani.jpeg", alt: "Gunung Rinjani" },
  { src: "assets/img/gili.jpg", alt: "Gili Trawangan" },
  { src: "assets/img/budayalokal.jpg", alt: "Desa Sade - Budaya Sasak" },
  { src: "assets/img/bukitmerse.jpg", alt: "Bukit Merese" },
  { src: "assets/img/pergasingan.avif", alt: "Bukit Pergasingan" },
  { src: "assets/img/anak.jpg", alt: "Danau Segara Anak" },
  { src: "assets/img/pantaipink.webp", alt: "Pantai Pink" }
];

// Target elemen galeri
const galleryContainer = document.getElementById("gallery");

// Menampilkan foto
function renderGallery() {
  galleryContainer.innerHTML = galleryPhotos.map(
    (photo) => `
    <div class="gallery-item">
      <img src="${photo.src}" alt="${photo.alt}" class="gallery-img" loading="lazy">
      <div class="overlay">${photo.alt}</div>
    </div>`
  ).join("");
}

// Jalankan fungsi render
if (galleryContainer) renderGallery();


// === Lightbox ===
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("gallery-img")) {
    lightbox.style.display = "flex";
    lightboxImg.src = e.target.src;
  }
});

lightbox.addEventListener("click", () => (lightbox.style.display = "none"));


// === Tombol Toggle Galeri ===
const toggleBtn = document.getElementById("toggle-gallery");
let showAll = false;

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    showAll = !showAll;
    if (showAll) {
      renderGallery(); // tampilkan semua foto
      toggleBtn.textContent = "Sembunyikan";
    } else {
      galleryContainer.innerHTML = galleryPhotos.slice(0, 6).map(
        (photo) => `
        <div class="gallery-item">
          <img src="${photo.src}" alt="${photo.alt}" class="gallery-img" loading="lazy">
          <div class="overlay">${photo.alt}</div>
        </div>`
      ).join("");
      toggleBtn.textContent = "Tampilkan Semua";
    }
  });
}
