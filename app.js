const products = [
  {id:1,name:"Kandi Podi",category:"Podulu",basePrice:149,grams:[100,250,500],description:"A classic Andhra lentil podi to enjoy with hot rice, ghee, idli or dosa.",tag:"TRADITIONAL",image:"assets/kandi-podi-photo.jpg",detail:"Bring a familiar Andhra touch to everyday meals with Kandi Podi. Its savoury lentil flavour pairs beautifully with warm rice and a little ghee, or enjoy it alongside idli and dosa."},
  {id:2,name:"Karivepaku Podi",category:"Podulu",basePrice:159,grams:[100,250,500],description:"A flavourful curry-leaf podi that makes a lovely accompaniment to rice, idli and dosa.",tag:"FAVOURITE",image:"assets/karivepaku-podi-photo.jpg",detail:"Enjoy the familiar aroma and taste of curry leaves in this Karivepaku Podi. Serve it with hot rice and ghee, or pair it with idli and dosa for a traditional meal."},
  {id:3,name:"Nuvvula Podi",category:"Podulu",basePrice:169,grams:[100,250,500],description:"A sesame podi with a rich, nutty flavour for everyday meals.",tag:"CLASSIC",image:"assets/nuvvula-podi-photo.jpg",detail:"Nuvvula Podi brings the distinctive nutty taste of sesame to your plate. Enjoy it with warm rice and ghee, or serve it as a flavourful side with your favourite South Indian breakfast."},
  {id:4,name:"Palli Podi",category:"Podulu",basePrice:149,grams:[100,250,500],description:"A peanut podi with a satisfying roasted flavour, perfect with rice, idli or dosa.",tag:"POPULAR",image:"assets/palli-podi-photo.jpg",detail:"Palli Podi adds a delicious roasted-peanut flavour to everyday meals. Mix it with hot rice and a little ghee, or enjoy it with idli and dosa."},
  {id:7,name:"Idli Podi",category:"Podulu",basePrice:235,grams:[100,250,500],customPrices:{100:110,250:235,500:450},description:"A traditional podi to enjoy with soft idlis and dosas.",tag:"IDLI SPECIAL",art:"podi",detail:"A tasty South Indian podi made to enjoy with idli and dosa. Mix with a little oil or ghee and serve.",ingredients:["Urad dal","Chana dal","White sesame","Red chilli","Curry leaf","Salt"],allergen:"Contains sesame."},
  {id:5,name:"Andhra Avakaya",category:"Pachhallu",basePrice:199,grams:[250,500,1000],description:"A beloved Andhra-style mango pickle to bring a bold, tangy touch to meals.",tag:"PICKLES",image:"assets/avakaya-small.jpg",detail:"Andhra Avakaya is a much-loved mango pickle traditionally enjoyed with curd rice, plain rice and everyday meals. Its bold pickle flavour makes a little serving a memorable part of the plate."},
  {id:6,name:"Traditional Ariselu",category:"Pindivantalu",basePrice:249,grams:[250,500,1000],description:"A traditional Andhra festive sweet made in the style of rice-and-jaggery ariselu.",tag:"FESTIVE",image:"assets/ariselu-small.jpg",detail:"Traditional Ariselu is a cherished festive sweet associated with celebrations and family gatherings. Made in the traditional rice-and-jaggery style, it is a lovely treat to share on special occasions or enjoy with a cup of tea."}
];
const selectedGrams = Object.fromEntries(products.filter(p=>p.grams).map(p=>[p.id,250]));
let cart = [];
try { cart = JSON.parse(localStorage.getItem("vaibhavamCart") || "[]"); } catch(e) { cart=[]; }
const grid = document.getElementById("productGrid");
const pageCategory = document.body.dataset.category || "Podulu";
const pageProducts = products.filter(p => p.category === pageCategory);
const priceFor = (p,g) => p.customPrices?.[g] ?? Math.round(p.basePrice*g/250);
const formatWeight = g => g >= 1000 ? (g/1000).toFixed(g%1000===0?0:1)+" kg" : g+" g";
const money = n => "₹"+Number(n).toLocaleString("en-IN");
function bowlArt(kind){const colors={pickle:"#9d4a2b",sweet:"#bd8a42"};const c=colors[kind]||"#b87936";return `<svg viewBox="0 0 240 180" role="img" aria-label="Decorative bowl"><ellipse cx="120" cy="139" rx="86" ry="16" fill="#c8b29b" opacity=".45"/><path d="M43 78 Q120 111 197 78 L181 133 Q120 164 59 133Z" fill="#9a6747"/><path d="M43 78 Q120 109 197 78 Q190 115 120 119 Q50 115 43 78Z" fill="#f7eee3" stroke="#8a5b3c" stroke-width="4"/><ellipse cx="120" cy="78" rx="77" ry="27" fill="${c}" stroke="#80512f" stroke-width="4"/></svg>`}
function render(list=pageProducts){
 if(!grid)return;
 const count=document.getElementById("productCount"); if(count) count.textContent=list.length+" products";
 grid.innerHTML=list.map(p=>{
  const grams=p.grams?selectedGrams[p.id]:null, price=p.grams?priceFor(p,grams):p.price;
  const photo=p.image?`<img class="product-photo" src="${p.image}" alt="${p.name}" loading="lazy">`:bowlArt(p.art);
  const sizeText=p.grams?`${p.grams.map(formatWeight).join(" · ")} sizes`:p.weight;
  return `<article class="product-card reference-card">
   <a class="product-visual reference-photo ${p.image?'photo-visual':''}" href="product.html?id=${p.id}" aria-label="View ${p.name}">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}${photo}</a>
   <div class="product-info reference-info"><span class="category-label">${p.category.toUpperCase()}</span><a class="product-title-link" href="product.html?id=${p.id}"><h3>${p.name}</h3></a><p class="reference-size">${sizeText}</p>
   ${p.grams?`<div class="pack-picker" aria-label="Choose pack size">${p.grams.map(g=>`<button type="button" class="pack-option ${g===grams?'selected':''}" onclick="chooseSize(${p.id},${g})">${formatWeight(g)}</button>`).join("")}</div>`:''}
   <div class="product-bottom"><div><span class="price">${money(price)}</span><small class="sample-note">${grams?formatWeight(grams):p.weight} · sample price</small></div><button class="add-btn" aria-label="Add ${p.name} to cart" ${p.pricePending?"disabled title=\"Price to be confirmed\"":`onclick="addToCart(${p.id},${grams||0})"`}>+</button></div>
   <a class="view-product" href="product.html?id=${p.id}">View product details →</a></div></article>`;
 }).join("");
}
function chooseSize(id,g){selectedGrams[id]=g;render(pageProducts)}
function cartPrice(item){const p=products.find(x=>x.id===item.id);return p.grams?priceFor(p,item.grams):p.price}
function saveCart(){localStorage.setItem("vaibhavamCart",JSON.stringify(cart));const c=document.getElementById("cartCount");if(c)c.textContent=cart.reduce((n,x)=>n+x.qty,0);renderCart()}
function addToCart(id,grams,qty=1){const p=products.find(x=>x.id===id);if(!p)return;const keyGrams=grams||0;const item=cart.find(x=>x.id===id&&(x.grams||0)===keyGrams);if(item)item.qty+=qty;else cart.push({id,grams:keyGrams||null,qty});saveCart();openCart()}
function renderCart(){const box=document.getElementById("cartItems");if(!box)return;if(!cart.length){box.innerHTML='<p class="empty">Your bag is waiting for something delicious.</p>'}else{box.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div><b>${p.name}</b><small style="display:block;color:#8b7b70">${x.grams?formatWeight(x.grams)+' · ':''}${money(cartPrice(x))} × ${x.qty}</small></div><div><b>${money(cartPrice(x)*x.qty)}</b><br><button onclick="removeItem(${x.id},${x.grams||0})">Remove</button></div></div>`}).join("")}const total=document.getElementById("cartTotal");if(total)total.textContent=money(cart.reduce((sum,x)=>sum+cartPrice(x)*x.qty,0))}
function removeItem(id,grams){cart=cart.filter(x=>!(x.id===id&&(x.grams||0)===grams));saveCart()}
function openCart(){document.getElementById("cartDrawer")?.classList.add("open");document.getElementById("overlay")?.classList.add("show")}
function closeCart(){document.getElementById("cartDrawer")?.classList.remove("open");document.getElementById("overlay")?.classList.remove("show")}
const cartToggle=document.getElementById("cartToggle");if(cartToggle)cartToggle.onclick=openCart;
const cartClose=document.getElementById("cartClose");if(cartClose)cartClose.onclick=closeCart;
const overlay=document.getElementById("overlay");if(overlay)overlay.onclick=closeCart;
const menuToggle=document.getElementById("menuToggle");const mobileMenu=document.getElementById("mobileMenu");if(menuToggle&&mobileMenu){menuToggle.onclick=()=>mobileMenu.classList.toggle("show");document.addEventListener("click",e=>{if(mobileMenu.classList.contains("show")&&!mobileMenu.contains(e.target)&&!menuToggle.contains(e.target))mobileMenu.classList.remove("show")});document.addEventListener("keydown",e=>{if(e.key==="Escape")mobileMenu.classList.remove("show")})}
document.querySelectorAll(".mobile-menu a").forEach(a=>a.onclick=()=>document.getElementById("mobileMenu").classList.remove("show"));
const filterToggle=document.getElementById("filterToggle");
if(filterToggle)filterToggle.onclick=()=>{const panel=document.getElementById("filterPanel");panel.classList.toggle("show");filterToggle.setAttribute("aria-expanded",panel.classList.contains("show")?"true":"false")};
const favFilter=document.getElementById("favouritesOnly");
if(favFilter)favFilter.onchange=()=>render(favFilter.checked?pageProducts.filter(p=>p.tag==="FAVOURITE"||p.tag==="POPULAR"):pageProducts);
const clearFilters=document.getElementById("clearFilters");
if(clearFilters)clearFilters.onclick=()=>{if(favFilter)favFilter.checked=false;render(pageProducts)};
const sortProducts=document.getElementById("sortProducts");if(sortProducts)sortProducts.onchange=e=>{let list=[...pageProducts];if(e.target.value==="low")list.sort((a,b)=>(a.basePrice||a.price)-(b.basePrice||b.price));if(e.target.value==="high")list.sort((a,b)=>(b.basePrice||b.price)-(a.basePrice||a.price));if(e.target.value==="new")list.reverse();render(list)};
const searchToggle=document.getElementById("searchToggle");if(searchToggle)searchToggle.onclick=()=>{document.getElementById("searchPanel").classList.add("show");document.getElementById("searchInput").focus()};
const searchClose=document.getElementById("searchClose");if(searchClose)searchClose.onclick=()=>document.getElementById("searchPanel").classList.remove("show");
const searchInput=document.getElementById("searchInput");if(searchInput)searchInput.oninput=e=>{const q=e.target.value.toLowerCase();render(pageProducts.filter(p=>(p.name+" "+p.category+" "+p.description).toLowerCase().includes(q)))};
const detailRoot=document.getElementById("productDetail");
if(detailRoot){
 const id=Number(new URLSearchParams(location.search).get("id")),p=products.find(x=>x.id===id);
 if(!p){detailRoot.innerHTML='<section class="detail-missing"><h1>Product not found</h1><a href="index.html#categories">Browse categories</a></section>'}
 else{
  let grams=p.grams?250:0,qty=1;
  const photo=p.image?`<img src="${p.image}" alt="${p.name}">`:bowlArt(p.art);
  detailRoot.innerHTML=`<div class="detail-crumb"><a href="index.html">Home</a> / <a href="${p.category==="Podulu"?"podulu.html":p.category==="Pachhallu"?"pachhallu.html":"pindivantalu.html"}">${p.category}</a> / ${p.name}</div>
   <div class="detail-layout"><div class="detail-image">${photo}</div><div class="detail-copy"><span class="category-label">${p.category.toUpperCase()}</span><h1>${p.name}</h1><p class="detail-description">${p.detail||p.description}</p>
   <div class="detail-price" id="detailPrice">${money(p.grams?priceFor(p,grams):p.price)}</div><p class="tax-note">Sample catalogue price · ${p.grams?formatWeight(grams):p.weight}</p>
   ${p.grams?`<div class="detail-size-label">CHOOSE A SIZE <span id="chosenSize">${formatWeight(grams)}</span></div><div class="detail-sizes">${p.grams.map(g=>`<button class="detail-size ${g===grams?'active':''}" data-size="${g}">${formatWeight(g)}<span>${money(priceFor(p,g))}</span></button>`).join("")}</div>`:''}
   <div class="quantity-row"><span>Quantity</span><div class="quantity-control"><button id="qtyMinus" aria-label="Decrease quantity">−</button><b id="qtyValue">1</b><button id="qtyPlus" aria-label="Increase quantity">+</button></div></div>
   <button class="detail-add" id="detailAdd">Add to cart</button><p class="detail-note">Product catalogue preview. Final availability, delivery and payment details will be confirmed before orders open.</p></div></div>
   <section class="vf-product-notes" aria-label="More about this product">
    <div class="vf-notes-heading"><span>THE VAIBHAVAM TOUCH</span><h2>A little more about your pick</h2><p>Simple details to help you choose and enjoy it.</p></div>
    <div class="vf-notes-grid">
     <article class="vf-note-card vf-note-feature"><span class="vf-note-number">01</span><div><small>GOOD WITH</small><h3>Serving idea</h3><p>${({1:"Try it with hot rice and a little ghee, or enjoy it with idli and dosa.",2:"Enjoy alongside hot rice, idli or dosa.",3:"Serve with warm rice and ghee, or as a side with your South Indian breakfast.",4:"Pair with hot rice, idli or dosa for a tasty meal.",5:"A classic partner for plain rice and curd rice.",6:"Enjoy as a sweet treat during tea time or family celebrations."})[p.id]}</p></div></article>
     <article class="vf-note-card"><span class="vf-note-number">02</span><div><small>WHAT'S INSIDE</small><h3>Ingredients & nutrition</h3><p>We’ll add the confirmed ingredient list and nutrition details from the final product label.</p></div></article>
     <article class="vf-note-card"><span class="vf-note-number">03</span><div><small>KEEP IT FRESH</small><h3>Storage</h3><p>Please follow the storage and best-before information printed on the product pack.</p></div></article>
     <article class="vf-note-card"><span class="vf-note-number">04</span><div><small>ORDER INFORMATION</small><h3>Delivery & support</h3><p>Delivery timelines, shipping charges and support details will be shown here before orders open.</p></div></article>
    </div>
    <div class="vf-review-strip"><div><span>YOUR WORDS MATTER</span><h3>Customer notes</h3><p>Customer reviews will appear here once orders begin.</p></div><span class="vf-review-mark">✳</span></div>
   </section>`;
  detailRoot.querySelectorAll("[data-size]").forEach(b=>b.onclick=()=>{grams=Number(b.dataset.size);detailRoot.querySelectorAll("[data-size]").forEach(x=>x.classList.toggle("active",x===b));document.getElementById("chosenSize").textContent=formatWeight(grams);document.getElementById("detailPrice").textContent=money(priceFor(p,grams));document.querySelector(".tax-note").textContent="Sample catalogue price · "+formatWeight(grams)});
  document.getElementById("qtyMinus").onclick=()=>{qty=Math.max(1,qty-1);document.getElementById("qtyValue").textContent=qty};
  document.getElementById("qtyPlus").onclick=()=>{qty=Math.min(20,qty+1);document.getElementById("qtyValue").textContent=qty};
  document.getElementById("detailAdd").onclick=()=>addToCart(p.id,grams,qty);
 }
}
const checkoutBtn=document.getElementById("checkoutBtn");if(checkoutBtn)checkoutBtn.onclick=()=>alert("Checkout is not active yet. Secure payment and order fulfilment will be configured before accepting orders.");
const yearEl=document.getElementById("year");if(yearEl)yearEl.textContent=new Date().getFullYear();
render();saveCart();

const homeFeatured=document.getElementById("homeFeaturedGrid");
if(homeFeatured){
 const featured=products.filter(p=>p.category==="Podulu").slice(0,4);
 homeFeatured.innerHTML=featured.map(p=>`<article class="home-product-card"><a class="home-product-image" href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="home-product-info"><small>VAIBHAVAM PODULU</small><h3>${p.name}</h3><div class="home-product-bottom"><b>${money(priceFor(p,250))}</b><a href="product.html?id=${p.id}">View details →</a></div></div></article>`).join("");
}
