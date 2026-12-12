
/* =====================================================
   1. SV HOTELS CONFIGURATION
   ===================================================== */

const CONFIG = {
  name: "SV HOTELS",
  whatsappNumber: "919876543210",
  phone: "+91 98765 43210",
  currency: "₹",
  deliveryCharge: 40,
  minOrderAmount: 200,
  deliveryAvailable: true,
  address: "SV Hotels, Near Nallavagu Bridge, Rajeev Nagar, Addanki, Andhra Pradesh 523201",
  mapQuery: "https://maps.app.goo.gl/Ah8XgY5VT71HC9ST6?g_st=ac",
  storyImage: "story.jpeg",
  email: "hello@svhotels.example",
  hours: "Open 24 Hours",
  cashNote: {
    delivery: "Cash on Delivery",
    takeaway: "Pay with cash at the restaurant.",
    dinein: "Pay with cash at the restaurant."
  }
};


/* =====================================================
   2. IMAGE CONFIGURATION
   ===================================================== */

const U = id =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const STORY_FALLBACK = U("photo-1555396273-367ea4eb4db5");

const FOOD_IMAGES = {
  soup: U("photo-1547592166-23ac45744acd"),
  drinks: U("photo-1544145945-f90425340c7e"),
  snacks: U("photo-1565299624946-b28f40a0ae38"),
  pasta: U("photo-1551183053-bf91a1d81141"),
  shakes: U("photo-1572490122747-3968b75cc699"),
  mocktail: U("photo-1513558161293-cdaf765edfd4"),
  tea: U("photo-1509042239860-f550ce710b93"),
  chickenCurry: U("photo-1603894584373-5ac82b2ae398"),
  vegCurry: U("photo-1631452180519-c014fe946bc7"),
  biryani: U("photo-1589302168068-964664d93dc0"),
  mutton: U("photo-1544025162-d76694265947"),
  seafood: U("photo-1510130387422-82bed34b37e9"),
  vegStarter: U("photo-1601050690597-df0568f70950"),
  chicken: U("photo-1604908176997-125f25cc6f3d"),
  egg: U("photo-1525351484163-7529414344d8")
};


/* =====================================================
   3. COMPLETE SV HOTELS MENU
   ===================================================== */

let nextId = 1;

function makeCategory(category, image, items, veg = false) {
  return {
    category,
    items: items.map(([name, price]) => ({
      id: "sv" + nextId++,
      cat: category,
      name,
      desc: `${name} - Freshly prepared at SV HOTELS.`,
      price,
      veg
    }))
  };
}

const MENU = [

  makeCategory("Soup's", FOOD_IMAGES.soup, [
    ["Veg Sweet Corn",109],
    ["Veg Hot And Sour",119],
    ["Mushroom Soup",139],
    ["Cream Of Mushroom Soup",179],
    ["Lemon Coriander Soup",179],
    ["Tomato Soup",139],
    ["Chicken Sweet Corn",159],
    ["Chicken Hot And Sour",159],
    ["Chicken Clear Soup",159],
    ["Mutton Soup",259],
    ["Chicken Manchew Soup",169],
    ["Veg Manchew Soup",129],
    ["Veg Clearsoup",129]
  ]),

  makeCategory("Beverage's", FOOD_IMAGES.drinks, [
    ["Thums Up",20],
    ["Sprite",20],
    ["Coco Cola",20],
    ["Maaja",10],
    ["Campa Cola",10],
    ["Campa Lemon",10],
    ["Fresh Lime Soda",35],
    ["Sweet Lime Soda",40],
    ["Lemon Juice",30],
    ["Lassi",40],
    ["Special Lassi",60],
    ["Butter Milk",30]
  ]),

  makeCategory("Snack's", FOOD_IMAGES.snacks, [
    ["Veg Burger",89],
    ["Egg Burger",99],
    ["Chicken Burger",119],
    ["Veg Sandwich",69],
    ["Egg Sandwich",79],
    ["Panner Sandwich",89],
    ["Chicken Sandwich",89],
    ["Freshfries",149],
    ["Chicken Nuggets",149],
    ["Veg Nuggets",119],
    ["Veg Lollipop",119],
    ["Corn Flakes",89],
    ["Plain Maggie",59],
    ["Veg Maggie",69],
    ["Egg Maggie",89],
    ["Cheese Maggie",89],
    ["Chicken Maggie",99]
  ]),

  makeCategory("Pasta", FOOD_IMAGES.pasta, [
    ["Cheese Pasta",null],
    ["Chicken Pasta",null],
    ["White Pasta",null],
    ["Sweet Corn",null],
    ["Oosmania",null],
    ["Sweet Biscuit",null]
  ]),

  makeCategory("Shake's", FOOD_IMAGES.shakes, [
    ["Mango",99],
    ["Sapota",99],
    ["Pome Granate",99],
    ["Seetha Phal",99],
    ["Apple",99],
    ["Dry Fruit",119],
    ["Banana",99],
    ["Oreo",119],
    ["Kit Kat",119],
    ["Dairy Milk",119]
  ]),

  makeCategory("Mock Tail's", FOOD_IMAGES.mocktail, [
    ["Blue Angle",69],
    ["Mint Mojito",59],
    ["Orange Blossom",59],
    ["Pine 'A' Colda",59],
    ["Sparkle Berry",59]
  ]),

  makeCategory("Tea & Coffee", FOOD_IMAGES.tea, [
    ["Tea / Sugar Less",20],
    ["Sv Special Tea",30],
    ["Allam Tea",30],
    ["Masala Tea",30],
    ["Lemon Tea",30],
    ["Elachi Tea",30],
    ["Black Tea",30],
    ["Coffee / Sugar Less",30],
    ["Sv Special Coffee",35],
    ["Black Coffee",35],
    ["Cold Coffee",70],
    ["Boost / Cold",30],
    ["Horlicks / Cold",30],
    ["Milk",25],
    ["Miriyala Paalu",30],
    ["Badam Milk",35],
    ["Pista Milk",35]
  ]),

  makeCategory("Non Veg Currie's", FOOD_IMAGES.chickenCurry, [
    ["Andhra Chicken Curry - Bone/Boneless",239],
    ["Sv Special Chicken",279],
    ["Gongura Chicken",279],
    ["Chicken Afghani",249],
    ["Butter Chicken",269],
    ["Kadai Chicken",259],
    ["Rajasthani Chicken",259],
    ["Kashmiri Chicken",279],
    ["Moughalai Chicken",269],
    ["Punjabi Chicken",279],
    ["Chettinad Chicken",259],
    ["Special Chicken",279]
  ], false),

  makeCategory("Veg Currie's", FOOD_IMAGES.vegCurry, [
    ["Panner Butter Masala",219],
    ["Kaju Panner",259],
    ["Shahi Panner",209],
    ["Kadai Panner",249],
    ["Punjabi Paneer (Sp)",249],
    ["Mixed Veg",209],
    ["Aloo Masala",149],
    ["Aloo Gobi",159],
    ["Aloo Palak",169],
    ["Paneer Palak",219],
    ["Plain Palak",139],
    ["Kaju Masala",239],
    ["Tomato Curry",139],
    ["Channa Masala",139],
    ["Methi Chaman",199],
    ["Dal Tadka",129],
    ["Mushroom Curry",219],
    ["Baby Corn Curry",219],
    ["Kadai Veg Curry",209],
    ["Veg Kolhapuri",209],
    ["Veg Jaipuri",209]
  ], true),

  makeCategory("Biryani", FOOD_IMAGES.biryani, [
    ["Chicken Biryani",279],
    ["Fry Biryani (5 pcs)",179],
    ["Mutton Biryani",349],
    ["Fish Biryani",289],
    ["Prawn Biryani",319],
    ["Panner Biryani",219],
    ["Veg Biryani",199],
    ["Mushroom Biryani",239],
    ["Sp Biryani (Nv)",239],
    ["Kaju Biryani",259],
    ["Mughalai Biryani",269],
    ["Lollipo Biryani",269],
    ["Wings Biryani",249],
    ["Gongura Chicken Biryani",259],
    ["Kalmi Biryani",309],
    ["Mixed Non Veg Biryani",359],
    ["Egg Biryani",209]
  ]),

  makeCategory("Mutton", FOOD_IMAGES.mutton, [
    ["Mutton Curry",329],
    ["Mutton Fry",339]
  ], false),

  makeCategory("Seafood", FOOD_IMAGES.seafood, [
    ["Fish Pulusu",299],
    ["Fish Iguru",279]
  ], false),

  makeCategory("Veg Starter's", FOOD_IMAGES.vegStarter, [
    ["Veg Manchurian",189],
    ["Gobi Chilli",189],
    ["Gobi Manchurian",189],
    ["Gobi 65",189],
    ["Panner Pakoda",219],
    ["Chilli Panner",219],
    ["Panner 65",239],
    ["Panner Manchurian",219],
    ["Panner Majestic",239],
    ["Chilli Mushroom",219],
    ["Mushroom 65",199],
    ["Mushroom Manchurian",199],
    ["Baby Corn Fry",189],
    ["Crispy Corn",199],
    ["Chilli Corn",189]
  ], true),

  makeCategory("Chicken", FOOD_IMAGES.chicken, [
    ["Chicken 65",239],
    ["Chicken Wings",239],
    ["Kodi Chips",279],
    ["Chicken Manchurian",249],
    ["Chili Chicken",249],
    ["Lollipop",259],
    ["Drumsticks",259],
    ["Chicken Boneless Fry",269],
    ["Chicken Roast Bone/Boneless",239],
    ["Ginger Chicken",239],
    ["Garlic Chicken",249],
    ["Popcorn Chicken",279],
    ["Lemon Chicken",239],
    ["Pachimirchi Kodi Vepudu",279],
    ["Majestic Chicken",259],
    ["Dragon Chicken",269],
    ["Kaju Chicken",289],
    ["Pepper Chicken",269],
    ["Chicken Keema Balls",289],
    ["Chicken Kaju Balls",299],
    ["Spicy Chicken",259]
  ], false),

  makeCategory("Egg", FOOD_IMAGES.egg, [
    ["Egg Keema",149],
    ["Egg Curry",159],
    ["Egg Burji",129],
    ["Chilli Egg",199],
    ["Egg Manchurian",219],
    ["Egg 65",209]
  ], false)

];

const CATS = ["All", ...MENU.map(c => c.category)];

const ALL_ITEMS = MENU.flatMap(c => c.items);


/* =====================================================
   4. GALLERY
   ===================================================== */

const GALLERY = [
  ["photo-1555396273-367ea4eb4db5","Restaurant ambience"],
  ["photo-1414235077428-338989a2e8c0","Dining experience"],
  ["photo-1504674900247-0877df9cc836","Food"],
  ["photo-1517248135467-4c7edcad34c4","Restaurant interior"],
  ["photo-1559339352-11d035aa65de","Dining area"],
  ["photo-1544025162-d76694265947","Food preparation"],
  ["photo-1589302168068-964664d93dc0","Biryani"]
];


/* =====================================================
   5. HELPERS & STATE
   ===================================================== */

const $ = (s,r=document) => r.querySelector(s);
const $$ = (s,r=document) => [...r.querySelectorAll(s)];

const fmt = n => CONFIG.currency + Number(n).toLocaleString("en-IN");

const TYPES = {
  delivery:"Home Delivery",
  takeaway:"Takeaway",
  dinein:"Dine-in Pre-order"
};

const state = {
  cart:{},
  type:CONFIG.deliveryAvailable ? "delivery" : "takeaway",
  cat:"All",
  opening:false
};

const decode = s => {
  const t = document.createElement("textarea");
  t.innerHTML = s;
  return t.value;
};

const esc = s => String(s)
  .replace(/&/g,"&amp;")
  .replace(/"/g,"&quot;")
  .replace(/</g,"&lt;")
  .replace(/>/g,"&gt;");

(function loadCart(){
  try {
    const raw = JSON.parse(localStorage.getItem("sv_hotels_cart") || "{}");

    if(raw && typeof raw === "object" && !Array.isArray(raw)){
      Object.entries(raw).forEach(([id,q]) => {
        q = Math.floor(Number(q));
        if(ALL_ITEMS.some(m => m.id === id && m.price !== null) &&
          Number.isFinite(q) && q >= 1){
          state.cart[id] = Math.min(20,q);
        }
      });
    }
  } catch {
    state.cart = {};
  }
})();

const saveCart = () => {
  try {
    localStorage.setItem("sv_hotels_cart",JSON.stringify(state.cart));
  } catch {}
};

function toast(msg){
  const t = $("#toast");
  if(!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"),2400);
}

function imgFallback(img){
  const apply = () => {
    img.style.background = "linear-gradient(135deg,#2a211a,#161311)";
    img.removeAttribute("src");
  };

  if(img.complete && img.naturalWidth === 0 && img.getAttribute("src")){
    return apply();
  }

  img.addEventListener("error",apply,{once:true});
}


/* =====================================================
   6. CART CALCULATIONS
   ===================================================== */

function cartLines(){
  return Object.entries(state.cart).map(([id,q]) => {
    const m = ALL_ITEMS.find(x => x.id === id);
    return m ? {...m,qty:q,total:m.price*q} : null;
  }).filter(Boolean);
}

function totals(){
  const lines = cartLines();
  const sub = lines.reduce((s,l) => s+l.total,0);
  const del = state.type === "delivery" && sub > 0
    ? CONFIG.deliveryCharge : 0;

  return {
    lines,
    sub,
    del,
    total:sub+del,
    count:lines.reduce((s,l) => s+l.qty,0)
  };
}


/* =====================================================
   7. MENU RENDER
   ===================================================== */

function renderTabs(){
  $("#menuTabs").innerHTML = CATS.map(c => `
    <button class="tab"
      role="tab"
      aria-selected="${c === state.cat}"
      data-cat="${esc(c)}">
      ${esc(c)}
    </button>
  `).join("");
}

function renderMenu() {
  const category = MENU.find(c => c.category === state.cat);

  const items = state.cat === "All"
    ? ALL_ITEMS
    : category ? category.items : [];

  $("#menuGrid").innerHTML = items.map(m => `
    <article class="dish menu-list-item">
      <div class="dish-body">
        <div class="dish-top">
          <h3>${esc(m.name)}</h3>
          <span class="price">
            ${m.price === null ? "Price on request" : fmt(m.price)}
          </span>
        </div>

        <div class="menu-item-bottom">
          <span class="diet">
            <span class="dot ${m.veg ? "" : "nv"}"></span>
            ${m.veg ? "Vegetarian" : "Non-Vegetarian"}
          </span>

          <button class="btn btn-ghost btn-sm"
            data-add="${m.id}"
            ${m.price === null ? "disabled" : ""}>
            ${m.price === null ? "Price unavailable" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  `).join("");
}


/* =====================================================
   8. CART ACTIONS
   ===================================================== */

function addToCart(id){
  const item = ALL_ITEMS.find(m => m.id === id);

  if(!item) return;

  if(item.price === null){
    toast("Price not available for this item.");
    return;
  }

  state.cart[id] = Math.min(20,(state.cart[id] || 0)+1);

  update();
  bumpCount();
  toast("Added to cart");
}

function setQty(id,q){
  q = Math.floor(q);

  if(!Number.isFinite(q) || q < 1){
    delete state.cart[id];
  } else {
    state.cart[id] = Math.min(20,q);
  }

  update();
}

function bumpCount(){
  const c = $("#cartCount");
  c.classList.remove("bump");
  void c.offsetWidth;
  c.classList.add("bump");
}

function update(){
  saveCart();

  const t = totals();

  $("#cartCount").textContent = t.count;

  const items = $("#cartItems");
  const foot = $("#cartFoot");

  if(!t.lines.length){
    items.innerHTML = `
      <div class="empty">
        <h4>Your cart is empty</h4>
        <p>Explore the SV HOTELS menu.</p>
        <button class="btn btn-gold" data-close>Browse Menu</button>
      </div>
    `;

    foot.hidden = true;

  } else {

    foot.hidden = false;

    items.innerHTML = t.lines.map(l => `
      <div class="ci">

        <div>
          <h4>${esc(l.name)}</h4>
          <small>${fmt(l.price)} each</small>

          <div class="qty">
            <button data-dec="${l.id}" aria-label="Decrease">−</button>
            <span>${l.qty}</span>
            <button data-inc="${l.id}" aria-label="Increase">+</button>
          </div>
        </div>

        <div class="ci-end">
          <span class="price">${fmt(l.total)}</span>
          <button class="rm" data-rm="${l.id}">Remove</button>
        </div>
      </div>
    `).join("");

  }

  $("#sumSub").textContent = fmt(t.sub);
  $("#sumDel").textContent = fmt(t.del);
  $("#rowDel").hidden = state.type !== "delivery";
  $("#sumTotal").textContent = fmt(t.total);

  $("#typeNote").textContent = state.type === "delivery"
    ? `Delivery charge ${fmt(CONFIG.deliveryCharge)} · Minimum order ${fmt(CONFIG.minOrderAmount)}`
    : state.type === "takeaway"
      ? "Collect from SV HOTELS."
      : "Pre-book your table at SV HOTELS.";

  $$('input[name="otype"]').forEach(r => {
    r.checked = r.value === state.type;
    if(r.value === "delivery"){
      r.disabled = !CONFIG.deliveryAvailable;
    }
  });

  renderMini();
}

function renderMini(){
  const t = totals();

  $("#miniSum").innerHTML =
    t.lines.map(l => `
      <div><span>${esc(l.name)} × ${l.qty}</span>
      <span>${fmt(l.total)}</span></div>
    `).join("") +

    `<div><span>Subtotal</span><span>${fmt(t.sub)}</span></div>` +

    (state.type === "delivery"
      ? `<div><span>Delivery</span><span>${fmt(t.del)}</span></div>`
      : "") +

    `<div class="t"><span>Total</span><span>${fmt(t.total)}</span></div>`;
}


/* =====================================================
   9. DRAWER & CHECKOUT
   ===================================================== */

let overlayTimer;

function openDrawer(){
  clearTimeout(overlayTimer);

  const ov = $("#overlay");
  ov.hidden = false;

  requestAnimationFrame(() => ov.classList.add("show"));

  $("#drawer").classList.add("open");
  $("#drawer").setAttribute("aria-hidden","false");

  document.body.style.overflow = "hidden";

  showView("cart");
}

function closeDrawer(){
  const ov = $("#overlay");

  ov.classList.remove("show");
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden","true");

  document.body.style.overflow = "";

  clearTimeout(overlayTimer);

  overlayTimer = setTimeout(() => {
    ov.hidden = true;
  },400);
}

function showView(v){
  $("#cartView").hidden = v !== "cart";
  $("#checkoutView").hidden = v !== "checkout";

  $("#drawerTitle").textContent =
    v === "cart" ? "Your Cart" : "Checkout";

  if(v === "checkout") configureForm();

  $("#checkoutView").scrollTop = 0;
  $("#cartView").scrollTop = 0;
}

function configureForm(){
  const t = state.type;

  $("#coType").textContent = TYPES[t];

  $('[data-group="delivery"]').hidden = t !== "delivery";
  $('[data-group="datetime"]').hidden = t === "delivery";
  $('[data-group="dinein"]').hidden = t !== "dinein";

  $("#dateLabel").textContent =
    t === "takeaway" ? "Preferred pickup date" : "Preferred visit date";

  $("#timeLabel").textContent =
    t === "takeaway" ? "Preferred pickup time" : "Preferred visit time";

  $("#notesLabel").textContent =
    t === "delivery" ? "Delivery instructions" : "Special instructions";

  $("#payNote").textContent = CONFIG.cashNote[t];

  const today = new Date(
    Date.now() - new Date().getTimezoneOffset()*60000
  ).toISOString().slice(0,10);

  $("#cDate").min = today;

  clearErrors();
  renderMini();
}


/* =====================================================
   10. VALIDATION
   ===================================================== */

function clearErrors(){
  $$(".err").forEach(e => e.textContent = "");
  $$(".field.bad").forEach(f => f.classList.remove("bad"));
}

function setErr(key,msg){
  const e = $(`[data-err="${key}"]`);

  if(e){
    e.textContent = msg;

    const f = e.closest(".field");
    if(f) f.classList.add("bad");
  }
}

const v = id => $(id).value.trim();

function validate(){
  clearErrors();

  const t = state.type;
  const tot = totals();
  const errs = {};

  if(!tot.lines.length){
    errs.cart = "Your cart is empty.";
  }

  if(v("#cName").length < 2){
    errs.name = "Please enter your full name.";
  }

  const mob = v("#cMobile")
    .replace(/[\s-]/g,"")
    .replace(/^(\+91|91|0)(?=\d{10}$)/,"");

  if(!/^[6-9]\d{9}$/.test(mob)){
    errs.mobile = "Enter a valid 10-digit Indian mobile number.";
  }

  if(t === "delivery"){
    if(!CONFIG.deliveryAvailable){
      errs.cart = "Home delivery unavailable.";
    }

    if(!v("#cHouse")) errs.house = "Required.";
    if(!v("#cStreet")) errs.street = "Required.";
    if(!v("#cCity")) errs.city = "Required.";
    if(!v("#cState")) errs.state = "Required.";

    if(!/^[1-9]\d{5}$/.test(v("#cPin"))){
      errs.pin = "Enter a valid 6-digit PIN.";
    }

    if(tot.sub > 0 && tot.sub < CONFIG.minOrderAmount){
      errs.cart = `Minimum delivery order is ${fmt(CONFIG.minOrderAmount)}.`;
    }

  } else {

    const d = v("#cDate");
    const tm = v("#cTime");

    if(!d){
      errs.date = "Select a date.";
    } else if(new Date(d+"T23:59:59") < new Date()){
      errs.date = "Date cannot be in the past.";
    }

    if(!tm){
      errs.time = "Select a time.";
    } else if(d && !errs.date && new Date(d+"T"+tm) < new Date()){
      errs.time = "Choose a future time.";
    }
  }

  if(t === "dinein"){
    const g = Number(v("#cGuests"));

    if(!Number.isInteger(g) || g < 1 || g > 20){
      errs.guests = "Guests must be 1–20.";
    }
  }

  Object.entries(errs).forEach(([k,m]) => setErr(k,m));

  if(errs.cart) toast(errs.cart);

  const first = $(".field.bad input");
  if(first) first.focus();

  return {
    ok:!Object.keys(errs).length,
    mobile:mob
  };
}


/* =====================================================
   11. WHATSAPP ORDERING
   ===================================================== */

function fmtDate(d){
  const [y,m,day] = d.split("-");
  return `${day}-${m}-${y}`;
}

function buildMessage(mobile){
  const t = state.type;
  const tot = totals();
  const L = [];

  L.push(
    "NEW ORDER - SV HOTELS",
    "",
    "Hello! I would like to place an order.",
    "",
    `Customer: ${v("#cName")}`,
    "",
    `Mobile: ${mobile}`,
    "",
    `Order Type: ${TYPES[t]}`,
    "",
    "ORDER ITEMS:",
    ""
  );

  tot.lines.forEach(l => {
    L.push(`${l.name} × ${l.qty} - ${fmt(l.total)}`);
  });

  L.push(
    "",
    `Subtotal: ${fmt(tot.sub)}`,
    ""
  );

  if(t === "delivery"){
    L.push(`Delivery Charge: ${fmt(tot.del)}`, "");
  }

  L.push(
    `Total: ${fmt(tot.total)}`,
    "",
    `Payment: ${t === "delivery" ? "Cash on Delivery" : "Cash at Restaurant"}`,
    ""
  );

  if(t === "delivery"){
    L.push(
      `Address: ${[
        v("#cHouse"),
        v("#cStreet"),
        v("#cCity"),
        v("#cState"),
        v("#cPin")
      ].join(", ")}`,
      ""
    );

    if(v("#cLandmark")){
      L.push(`Landmark: ${v("#cLandmark")}`, "");
    }

  } else {

    const w = t === "takeaway" ? "Pickup" : "Table Visit";

    L.push(
      `${w} Date: ${fmtDate(v("#cDate"))}`,
      "",
      `${w} Time: ${v("#cTime")}`,
      ""
    );

    if(t === "dinein"){
      L.push(`Guests: ${v("#cGuests")}`, "");
    }
  }

  L.push(
    `Instructions: ${v("#cNotes") || "None"}`,
    "",
    "SV HOTELS - Addanki"
  );

  return L.join("\n");
}

const waUrl = (msg = "") =>
  `https://wa.me/${CONFIG.whatsappNumber}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

function placeOrder(e){
  e.preventDefault();

  if(state.opening) return;

  if(!/^\d{10,15}$/.test(CONFIG.whatsappNumber)){
    toast("WhatsApp number is not configured correctly.");
    return;
  }

  const r = validate();

  if(!r.ok) return;

  const url = waUrl(buildMessage(r.mobile));

  state.opening = true;

  const btn = $("#waBtn");
  const st = $("#waStatus");

  btn.disabled = true;
  st.hidden = false;

  st.innerHTML = `
    Your order details are ready!
    Please send the message on WhatsApp to complete your order.
    <br>
    <small>
      Opening WhatsApp...
      <a href="${url}" target="_blank" rel="noopener">
        Tap here if WhatsApp does not open.
      </a>
    </small>
  `;

  let w = null;

  try {
    w = window.open(url,"_blank");
  } catch {}

  if(w){
    try { w.opener = null; } catch {}
  }

  setTimeout(() => {
    state.opening = false;
    btn.disabled = false;
  },3000);
}


/* =====================================================
   12. GALLERY & LIGHTBOX
   ===================================================== */

let lb = 0;

function renderGallery(){
  $("#galGrid").innerHTML = GALLERY.map((g,i) => `
    <button data-lb="${i}" aria-label="Open image: ${esc(g[1])}">
      <img loading="lazy" src="${U(g[0])}" alt="${esc(g[1])}">
    </button>
  `).join("");

  $$("#galGrid img").forEach(imgFallback);
}

function showLb(i){
  lb = (i+GALLERY.length)%GALLERY.length;

  const im = $("#lbImg");

  im.src = U(GALLERY[lb][0]).replace("w=800","w=1400");
  im.alt = GALLERY[lb][1];
}

function openLb(i){
  $("#lightbox").hidden = false;
  showLb(i);
  document.body.style.overflow = "hidden";
  $("#lbClose").focus();
}

function closeLb(){
  $("#lightbox").hidden = true;

  document.body.style.overflow =
    $("#drawer").classList.contains("open") ? "hidden" : "";
}


/* =====================================================
   13. RESTAURANT CONFIGURATION & FOOTER
   ===================================================== */

function fillConfig(){
  document.title = `${CONFIG.name} — Multi Cuisine Restaurant`;

  $("#fAddress").textContent = CONFIG.address;
  $("#fHours").textContent = CONFIG.hours;

  const p = $("#fPhone");

  p.textContent = CONFIG.phone;
  p.href = "tel:" + CONFIG.phone.replace(/[^\d+]/g,"");

  const email = $("#fEmail");

  if(email){
    email.textContent = CONFIG.email;
    email.href = "mailto:" + CONFIG.email;
  }

  $("#fWa").href = waUrl("Hello! I would like to know more about SV HOTELS.");

  $("#reserveWa").href = waUrl(
    "Hello! I would like to reserve a table at SV HOTELS.\n\nName:\nDate:\nTime:\nGuests:"
  );

  $("#reserveTel").href = p.href;

  $("#year").textContent = new Date().getFullYear();

  // Google Maps

  const mf = $("#mapFrame");

  const mapUrl =
    "https://www.google.com/maps?q=" +
    encodeURIComponent(CONFIG.address) +
    "&output=embed";

  mf.src = mapUrl;

  $("#mapLink").href = CONFIG.mapQuery;

  // Story image

  const si = $("#storyImg");

  let usedFallback = false;

  const useFallback = () => {
    if(!usedFallback){
      usedFallback = true;
      si.src = STORY_FALLBACK;
    }
  };

  si.addEventListener("error",useFallback);

  if(si.getAttribute("src") !== CONFIG.storyImage){
    si.src = CONFIG.storyImage;
  } else if(si.complete && si.naturalWidth === 0){
    useFallback();
  }
}


/* =====================================================
   14. WEBSITE INITIALIZATION
   ===================================================== */

document.addEventListener("DOMContentLoaded",() => {

  fillConfig();
  renderTabs();
  renderMenu();
  renderGallery();
  update();

  // Loader

  const hideLoader = () => {
    const loader = $("#loader");
    if(loader) loader.classList.add("done");
  };

  window.addEventListener("load",() => {
    setTimeout(hideLoader,500);
  });

  setTimeout(hideLoader,2500);


  // Header scroll

  const hdr = $("#header");

  const onScroll = () => {
    hdr.classList.toggle("scrolled",scrollY > 40);
  };

  onScroll();

  addEventListener("scroll",onScroll,{passive:true});


  // Mobile navigation

  const nav = $("#nav");
  const tog = $("#navToggle");

  const closeNav = () => {
    nav.classList.remove("open");
    tog.setAttribute("aria-expanded","false");
    document.body.style.overflow = "";
  };

  tog.addEventListener("click",() => {
    const o = nav.classList.toggle("open");

    tog.setAttribute("aria-expanded",String(o));

    document.body.style.overflow = o ? "hidden" : "";
  });

  $$("#nav a,#wordmark").forEach(a => {
    a.addEventListener("click",closeNav);
  });


  // Active section navigation

  const links = $$("#nav a");

  if("IntersectionObserver" in window){

    const spy = new IntersectionObserver(es => {
      es.forEach(en => {
        if(en.isIntersecting){
          links.forEach(l => {
            l.classList.toggle(
              "active",
              l.getAttribute("href") === "#" + en.target.id
            );
          });
        }
      });
    },{rootMargin:"-45% 0px -50% 0px"});

    ["home","story","menu","gallery","reservations","contact"].forEach(id => {
      const s = document.getElementById(id);
      if(s) spy.observe(s);
    });


    // Scroll reveal

    const rv = new IntersectionObserver(es => {
      es.forEach(en => {
        if(en.isIntersecting){
          en.target.classList.add("in");
          rv.unobserve(en.target);
        }
      });
    },{threshold:.12});

    $$(".reveal").forEach((el,i) => {
      el.style.transitionDelay = (i%4)*80+"ms";
      rv.observe(el);
    });
  }


  // Hero parallax

  const col = $("#collage");

  if(col && !matchMedia("(prefers-reduced-motion: reduce)").matches){

    let ticking = false;

    addEventListener("scroll",() => {
      if(ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        col.style.translate =
          `0 ${Math.min(scrollY,900)*-0.05}px`;

        ticking = false;
      });

    },{passive:true});
  }


  // Menu category click

  $("#menuTabs").addEventListener("click",e => {
    const b = e.target.closest("[data-cat]");

    if(!b) return;

    state.cat = b.dataset.cat;

    renderTabs();
    renderMenu();
  });


  // Add to cart

  $("#menuGrid").addEventListener("click",e => {
    const b = e.target.closest("[data-add]");

    if(b && !b.disabled){
      addToCart(b.dataset.add);
    }
  });


  // Cart open/close

  $("#cartBtn").addEventListener("click",openDrawer);

  $("#closeDrawer").addEventListener("click",closeDrawer);

  $("#overlay").addEventListener("click",closeDrawer);


  // Cart quantity controls

  $("#cartItems").addEventListener("click",e => {

    const b = e.target.closest("button");

    if(!b) return;

    if(b.dataset.inc){
      setQty(
        b.dataset.inc,
        (state.cart[b.dataset.inc]||0)+1
      );

    } else if(b.dataset.dec){

      setQty(
        b.dataset.dec,
        (state.cart[b.dataset.dec]||0)-1
      );

    } else if(b.dataset.rm){

      setQty(b.dataset.rm,0);

    } else if(b.hasAttribute("data-close")){

      closeDrawer();
      location.hash = "#menu";
    }
  });


  // Order type switch

  $("#typeSwitch").addEventListener("change",e => {
    if(e.target.name === "otype"){
      state.type = e.target.value;
      update();
    }
  });


  // Checkout

  $("#checkoutBtn").addEventListener("click",() => {

    if(!totals().lines.length){
      return toast("Your cart is empty.");
    }

    showView("checkout");
  });

  $("#backBtn").addEventListener("click",() => {
    $("#waStatus").hidden = true;
    showView("cart");
  });

  $("#orderForm").addEventListener("submit",placeOrder);


  // Input validation

  $("#cMobile").addEventListener("input",e => {
    e.target.value = e.target.value.replace(/[^\d+\s-]/g,"");
  });

  $("#cPin").addEventListener("input",e => {
    e.target.value = e.target.value.replace(/\D/g,"");
  });


  // Gallery

  $("#galGrid").addEventListener("click",e => {
    const b = e.target.closest("[data-lb]");

    if(b) openLb(+b.dataset.lb);
  });

  $("#lbClose").addEventListener("click",closeLb);

  $("#lbPrev").addEventListener("click",() => showLb(lb-1));

  $("#lbNext").addEventListener("click",() => showLb(lb+1));

  $("#lightbox").addEventListener("click",e => {
    if(e.target.id === "lightbox") closeLb();
  });


  // Keyboard

  document.addEventListener("keydown",e => {

    if(!$("#lightbox").hidden){

      if(e.key === "Escape") closeLb();
      if(e.key === "ArrowLeft") showLb(lb-1);
      if(e.key === "ArrowRight") showLb(lb+1);

    } else if(e.key === "Escape"){

      if($("#drawer").classList.contains("open")){
        closeDrawer();
      } else if(nav.classList.contains("open")){
        closeNav();
      }
    }
  });


  // Demo order status

  const steps = $$("#steps li");

  let si = 0;
  let timer;

  const demo = $("#demoStatus");

  if(demo){
    demo.addEventListener("click",() => {

      clearInterval(timer);

      steps.forEach(s => s.classList.remove("on"));

      si = 0;

      timer = setInterval(() => {

        if(si >= steps.length){
          return clearInterval(timer);
        }

        steps[si++].classList.add("on");

      },900);
    });
  }


  // Newsletter demo

  const newsletter = $("#newsletter");

  if(newsletter){
    newsletter.addEventListener("submit",e => {

      e.preventDefault();

      const m = $("#newsMsg");

      m.textContent =
        /^\S+@\S+\.\S+$/.test($("#newsEmail").value.trim())
          ? "Thank you. (Demo: no email was stored.)"
          : "Please enter a valid email.";
    });
  }

});
