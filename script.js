const produits = [
  {id:1,nom:"Samsung Galaxy A55",cat:"telephone",prix:1299,icon:"📱"},
  {id:2,nom:"iPhone 15",cat:"telephone",prix:3499,icon:"📱"},
  {id:3,nom:"Xiaomi Redmi Note 13",cat:"telephone",prix:799,icon:"📱"},
  {id:4,nom:"Laptop HP 15",cat:"ordinateur",prix:1899,icon:"💻"},
  {id:5,nom:"Lenovo IdeaPad 3",cat:"ordinateur",prix:1650,icon:"💻"},
  {id:6,nom:"Écouteurs Bluetooth",cat:"accessoire",prix:89,icon:"🎧"},
  {id:7,nom:"Chargeur rapide 25W",cat:"accessoire",prix:45,icon:"🔌"},
  {id:8,nom:"Montre connectée",cat:"accessoire",prix:199,icon:"⌚"}
];
let panier = [];

const grid = document.getElementById("grid");
function afficherProduits(cat){
  const liste = cat === "tous" ? produits : produits.filter(p => p.cat === cat);
  grid.innerHTML = liste.map(p => `
    <article class="product">
      <div class="icon">${p.icon}</div>
      <h3>${p.nom}</h3>
      <span class="price">${p.prix} DT</span>
      <button class="btn" onclick="ajouter(${p.id})">Ajouter au panier</button>
    </article>`).join("");
}

document.getElementById("filters").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  afficherProduits(e.target.dataset.cat);
});

function ajouter(id){
  const item = panier.find(i => i.id === id);
  if (item) item.qte++;
  else panier.push({...produits.find(p => p.id === id), qte:1});
  majPanier();
}
function retirer(id){
  const item = panier.find(i => i.id === id);
  item.qte--;
  if (item.qte === 0) panier = panier.filter(i => i.id !== id);
  majPanier();
}
function majPanier(){
  document.getElementById("cartItems").innerHTML = panier.length
    ? panier.map(i => `<li><span>${i.nom} × ${i.qte}</span><span>${i.prix*i.qte} DT <button onclick="retirer(${i.id})">−</button></span></li>`).join("")
    : "<li>Votre panier est vide. Ajoutez un produit pour commencer.</li>";
  document.getElementById("cartCount").textContent = panier.reduce((s,i) => s + i.qte, 0);
  document.getElementById("cartTotal").textContent = panier.reduce((s,i) => s + i.prix*i.qte, 0);
}

const cart = document.getElementById("cart");
document.getElementById("cartBtn").onclick = () => cart.classList.add("open");
document.getElementById("closeCart").onclick = () => cart.classList.remove("open");
document.getElementById("orderBtn").onclick = () => {
  if (!panier.length) return;
  panier = []; majPanier();
  document.getElementById("cartItems").innerHTML = "<li>Commande envoyée ! Nous vous appelons sous 24h.</li>";
};

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("msg").value.trim();
  const out = document.getElementById("formMsg");
  if (!nom || !msg) { out.textContent = "Remplissez votre nom et votre message."; out.style.color = "crimson"; return; }
  if (!/^\S+@\S+\.\S+$/.test(email)) { out.textContent = "Entrez une adresse e-mail valide."; out.style.color = "crimson"; return; }
  out.textContent = "Message envoyé. Merci " + nom + " !"; out.style.color = "green";
  e.target.reset();
});

afficherProduits("tous");
majPanier();
