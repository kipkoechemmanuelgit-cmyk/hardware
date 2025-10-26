// Simple SPA logic: products (replace image_url values with your URLs), search, filters, cart
const PRODUCTS = [
  {
    id: 'p-001',
    title: 'Electric Drill 500W',
    price: 4200,
    image_url: 'https://via.placeholder.com/600x400?text=Drill',
    category: 'Power Tools',
    rating: 4.6,
    desc: 'Lightweight drill for home and workshop.'
  },
  {
    id: 'p-002',
    title: 'Box of Nails 3 inch (500pcs)',
    price: 450,
    image_url: 'https://via.placeholder.com/600x400?text=Nails',
    category: 'Hardware',
    rating: 4.2,
    desc: 'High-grade galvanized nails for general use.'
  },
  {
    id: 'p-003',
    title: 'LED Work Light Rechargeable',
    price: 1800,
    image_url: 'https://via.placeholder.com/600x400?text=Work+Light',
    category: 'Lighting',
    rating: 4.7,
    desc: 'Bright, rechargeable, durable.'
  }
  // add more products here (you said images will be URLs)
];

// Simple state
let state = {
  products: PRODUCTS,
  cart: {},
  filters: {category: 'all', q: '', sort: 'popular'}
};

// UI elements
const productGrid = document.getElementById('productGrid');
const loading = document.getElementById('loading');
const tmpl = document.getElementById('productTemplate');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('categoryFilter');
const sortBy = document.getElementById('sortBy');
const filterBtn = document.getElementById('filterBtn');
const filtersPanel = document.getElementById('filters');
const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkout = document.getElementById('checkout');

// Init
function init(){
  populateCategories();
  renderProducts(state.products);
  searchInput.addEventListener('input', onSearch);
  sortBy.addEventListener('change', onSort);
  filterBtn.addEventListener('click', ()=>filtersPanel.classList.toggle('hidden'));
  document.getElementById('applyFilters').addEventListener('click', applyFilters);
  cartBtn.addEventListener('click', ()=>cartPanel.classList.toggle('hidden'));
  checkout.addEventListener('click', onCheckout);
}

function populateCategories(){
  const cats = [...new Set(PRODUCTS.map(p=>p.category))].sort();
  cats.forEach(c=>{
    const opt = document.createElement('option'); opt.value=c; opt.textContent=c;
    categorySelect.appendChild(opt);
  });
}

function onSearch(e){
  state.filters.q = e.target.value.trim().toLowerCase();
  applyFilters();
}

function onSort(e){
  state.filters.sort = e.target.value;
  applyFilters();
}

function applyFilters(){
  const cat = categorySelect.value;
  state.filters.category = cat;
  let list = PRODUCTS.slice();
  if(state.filters.q){
    list = list.filter(p=> (p.title+p.desc).toLowerCase().includes(state.filters.q));
  }
  if(cat !== 'all') list = list.filter(p=>p.category===cat);
  if(state.filters.sort === 'price_low') list.sort((a,b)=>a.price-b.price);
  else if(state.filters.sort === 'price_high') list.sort((a,b)=>b.price-a.price);
  else list.sort((a,b)=> (b.rating||0)-(a.rating||0));
  renderProducts(list);
}

function renderProducts(list){
  productGrid.innerHTML='';
  loading.style.display = list.length ? 'none' : 'block';
  list.forEach(p=>{
    const node = tmpl.content.cloneNode(true);
    const img = node.querySelector('.card-img'); img.src = p.image_url; img.alt = p.title;
    node.querySelector('.card-title').textContent = p.title;
    node.querySelector('.card-price').textContent = 'KES ' + p.price.toLocaleString();
    node.querySelector('.card-desc').textContent = p.desc;
    node.querySelector('.badge').textContent = p.category;
    node.querySelector('.rating').textContent = '★ ' + (p.rating || 0);
    const addBtn = node.querySelector('.addCart');
    addBtn.addEventListener('click', ()=> addToCart(p.id));
    productGrid.appendChild(node);
  });
}

function addToCart(pid){
  const p = PRODUCTS.find(x=>x.id===pid);
  if(!p) return;
  state.cart[pid] = (state.cart[pid] || 0) + 1;
  updateCartUI();
}

function updateCartUI(){
  const keys = Object.keys(state.cart);
  cartCount.textContent = keys.reduce((s,k)=>s+state.cart[k],0);
  cartItems.innerHTML = '';
  let total=0;
  keys.forEach(k=>{
    const p = PRODUCTS.find(x=>x.id===k);
    const qty = state.cart[k];
    const row = document.createElement('div');
    row.className='cart-row';
    row.textContent = ${p.title} × ${qty} — KES ${p.price*qty};
    cartItems.appendChild(row);
    total += p.price * qty;
  });
  cartTotal.textContent = total.toLocaleString();
}

function onCheckout(){
  // Simple: open whatsapp chat or email with order summary
  const keys = Object.keys(state.cart);
  if(!keys.length){ alert('Cart empty'); return; }
  const items = keys.map(k=>{
    const p = PRODUCTS.find(x=>x.id===k);
    return ${p.title} x${state.cart[k]} (KES ${p.price*state.cart[k]});
  }).join('\n');
  const msg = encodeURIComponent(Hello, I'd like to order:\n${items}\nTotal: KES ${cartTotal.textContent});
  // Replace phone number below with seller number if you want direct WhatsApp
  const phone = '+254700000000';
  window.open(https://wa.me/${phone.replace(/\D/g,'')}?text=${msg}, '_blank');
}

// initialize app
init();