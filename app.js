const products = [
  {id:1,name:"Kandi Podi",category:"Podulu",basePrice:149,grams:[100,250,500],description:"A comforting Andhra-style lentil podi for everyday meals.",tag:"TRADITIONAL",image:"assets/kandi-podi-photo.jpg"},
  {id:2,name:"Karivepaku Podi",category:"Podulu",basePrice:159,grams:[100,250,500],description:"A fragrant curry-leaf powder to enjoy with rice or idli.",tag:"FAVOURITE",image:"assets/karivepaku-podi-photo.jpg"},
  {id:3,name:"Nuvvula Podi",category:"Podulu",basePrice:169,grams:[100,250,500],description:"A nutty sesame podi inspired by homestyle recipes.",tag:"CLASSIC",image:"assets/nuvvula-podi-photo.jpg"},
  {id:4,name:"Palli Podi",category:"Podulu",basePrice:149,grams:[100,250,500],description:"A roasted peanut powder with a familiar traditional taste.",tag:"POPULAR",image:"assets/palli-podi-photo.jpg"},
  {id:5,name:"Andhra Avakaya",category:"Pachhallu",price:199,weight:"250 g",description:"A catalogue placeholder for a classic Andhra pickle.",tag:"PICKLES",art:"pickle"},
  {id:6,name:"Traditional Ariselu",category:"Pindivantalu",price:249,weight:"250 g",description:"A festive sweet category placeholder for your own recipe.",tag:"FESTIVE",art:"sweet"}
];
const selectedGrams = Object.fromEntries(products.filter(p=>p.grams).map(p=>[p.id,100]));
let cart = JSON.parse(localStorage.getItem("vaibhavamCart") || "[]");
const grid = document.getElementById("productGrid");
const pageCategory = document.body.dataset.category || "Podulu";
const pageProducts = products.filter(p => p.category === pageCategory);
const priceFor = (p,g) => Math.round(p.basePrice*g/100);
function bowlArt(kind){const colors={pickle:"#9d4a2b",sweet:"#bd8a42"};const c=colors[kind]||"#b87936";return `<svg viewBox="0 0 240 180" role="img" aria-label="Decorative bowl"><ellipse cx="120" cy="139" rx="86" ry="16" fill="#c8b29b" opacity=".45"/><path d="M43 78 Q120 111 197 78 L181 133 Q120 164 59 133Z" fill="#9a6747"/><path d="M43 78 Q120 109 197 78 Q190 115 120 119 Q50 115 43 78Z" fill="#f7eee3" stroke="#8a5b3c" stroke-width="4"/><ellipse cx="120" cy="78" rx="77" ry="27" fill="${c}" stroke="#80512f" stroke-width="4"/><g fill="#f0d39b" opacity=".8"><circle cx="90" cy="72" r="4"/><circle cx="115" cy="84" r="3"/><circle cx="145" cy="68" r="4"/><circle cx="161" cy="82" r="3"/><circle cx="105" cy="61" r="3"/><circle cx="132" cy="60" r="3"/></g><path d="M60 127 Q120 151 180 127" fill="none" stroke="#e7c9a7" stroke-width="3"/></svg>`}
function render(list=pageProducts){
  if (!grid) return;
  grid.innerHTML=list.map(p=>{
    const grams=p.grams?selectedGrams[p.id]:null;
    const price=p.grams?priceFor(p,grams):p.price;
    const photo=p.image?`<img class="product-photo" src="${p.image}" alt="${p.name} in a traditional bowl" loading="lazy">`:bowlArt(p.art);
    const pack=p.grams?`<div class="pack-picker" role="group" aria-label="Choose ${p.name} pack size">${p.grams.map(g=>`<button type="button" class="pack-option ${g===grams?'selected':''}" aria-pressed="${g===grams}" onclick="chooseSize(${p.id},${g})">${g} g</button>`).join("")}</div>`:"";
    const weight=p.grams?`${grams} g · sample price`:p.weight+" · sample price";
    return `<article class="product-card"><div class="product-visual ${p.image?'photo-visual':''}"><span class="product-tag">${p.tag}</span>${photo}</div><div class="product-info"><span class="category-label">${p.category.toUpperCase()}</span><h3>${p.name}</h3><p>${p.description}</p>${pack}<div class="product-bottom"><div><span class="price">₹${price}</span><small class="sample-note">${weight}</small></div><button class="add-btn" aria-label="Add ${p.name}${grams?' '+grams+' grams':''} to cart" onclick="addToCart(${p.id}${grams?','+grams:''})">+</button></div></div></article>`;
  }).join("");
}
function chooseSize(id,g){selectedGrams[id]=g;render(pageProducts)}
function cartPrice(item){const p=products.find(x=>x.id===item.id);return p.grams?priceFor(p,item.grams):p.price}
function saveCart(){localStorage.setItem("vaibhavamCart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);renderCart()}
function addToCart(id,grams){const p=products.find(x=>x.id===id);const keyGrams=grams||0;const item=cart.find(x=>x.id===id&&(x.grams||0)===keyGrams);if(item)item.qty++;else cart.push({id,grams:keyGrams||null,qty:1});saveCart();openCart()}
function renderCart(){const box=document.getElementById("cartItems");if(!cart.length){box.innerHTML='<p class="empty">Your bag is waiting for something delicious.</p>'}else{box.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div><b>${p.name}</b><small style="display:block;color:#8b7b70">${x.grams?x.grams+' g · ':''}₹${cartPrice(x)} × ${x.qty}</small></div><div><b>₹${cartPrice(x)*x.qty}</b><br><button onclick="removeItem(${x.id},${x.grams||0})">Remove</button></div></div>`}).join("")}document.getElementById("cartTotal").textContent="₹"+cart.reduce((sum,x)=>sum+cartPrice(x)*x.qty,0)}
function removeItem(id,grams){cart=cart.filter(x=>!(x.id===id&&(x.grams||0)===grams));saveCart()}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show")}
const cartToggle=document.getElementById("cartToggle"); if(cartToggle) cartToggle.onclick=openCart; const cartClose=document.getElementById("cartClose"); if(cartClose) cartClose.onclick=closeCart; const overlay=document.getElementById("overlay"); if(overlay) overlay.onclick=closeCart;
const menuToggle=document.getElementById("menuToggle"); if(menuToggle) menuToggle.onclick=()=>document.getElementById("mobileMenu").classList.toggle("show");
document.querySelectorAll(".mobile-menu a").forEach(a=>a.onclick=()=>document.getElementById("mobileMenu").classList.remove("show"));
const sortProducts=document.getElementById("sortProducts"); if(sortProducts) sortProducts.onchange=e=>{let list=[...pageProducts];if(e.target.value==="low")list.sort((a,b)=>(a.basePrice||a.price)-(b.basePrice||b.price));if(e.target.value==="high")list.sort((a,b)=>(b.basePrice||b.price)-(a.basePrice||a.price));render(list)};
document.querySelectorAll("[data-filter]").forEach(a=>a.onclick=()=>render(pageProducts.filter(p=>p.category===a.dataset.filter)));
const searchToggle=document.getElementById("searchToggle"); if(searchToggle) searchToggle.onclick=()=>{document.getElementById("searchPanel").classList.add("show");document.getElementById("searchInput").focus()};
const searchClose=document.getElementById("searchClose"); if(searchClose) searchClose.onclick=()=>document.getElementById("searchPanel").classList.remove("show");
const searchInput=document.getElementById("searchInput"); if(searchInput) searchInput.oninput=e=>{const q=e.target.value.toLowerCase();render(pageProducts.filter(p=>(p.name+" "+p.category+" "+p.description).toLowerCase().includes(q)))};
const checkoutBtn=document.getElementById("checkoutBtn"); if(checkoutBtn) checkoutBtn.onclick=()=>alert("Checkout is not active yet. Add verified FSSAI details, business contact, shipping rules and secure payment verification before accepting orders.");
const yearEl=document.getElementById("year"); if(yearEl) yearEl.textContent=new Date().getFullYear();render();saveCart();
