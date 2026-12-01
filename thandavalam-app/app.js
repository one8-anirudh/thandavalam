// 1. Authentic Tamil Nadu Junction Menus
const STATION_MENUS = {
  MAS: {
    name: "Chennai Central (MAS)",
    subtitle: "Heritage tiffin rooms & Mylapore-style kitchens within 10 mins of PF 1–11.",
    items: [
      {
  id: "mas1",
  name: "Madras Ghee Podi Idli",
  kitchen: "Mylapore Tiffin Express",
  price: 110,
  type: "veg",
  emoji: "🧈",
  image: "images/ghee-podi-idli.jpg",
  desc: "Soft steamed mini idlis tossed in roasted sesame-lentil milagai podi and pure cow ghee."
},
      {
  id: "mas2",
  name: "Kumbakonam Degree Filter Kaapi Flask",
  kitchen: "Madras Coffee House",
  price: 140,
  type: "sweets",
  emoji: "☕",
  image: "images/degree-coffee.jpg",
  desc: "Spill-proof 250ml thermal flask with brass davara-tumbler & frothy chicory decoction."
},
      {
  id: "mas3",
  name: "Madras Marina Fish Curry Meals",
  kitchen: "Kasimedu Coastal Kitchen",
  price: 220,
  type: "nonveg",
  emoji: "🐟",
  image: "images/fish-meals.jpg",
  desc: "Steamed ponni rice, tangy vanjaram fish kuzhambu, prawn thokku, rasam & appalam."
},
{
  id: "mas4",
  name: "Crispy Rava Masala Dosa & Vada",
  kitchen: "Saravana Bhavan Trackside",
  price: 135,
  type: "veg",
  emoji: "🥞",
  image: "images/rava-dosa.jpg",
  desc: "Lacy semolina roast stuffed with potato masala, accompanied by crispy medu vada & 3 chutneys."
},
      
    ]
  },
  MDU: {
    name: "Madurai Junction (MDU)",
    subtitle: "Temple city’s iconic late-night Kari Dosa & chilled Jigarthanda delivered to your berth.",
    items: [
      {
  id: "mdu1",
  name: "Madurai Mutton Kari Dosa",
  kitchen: "Konar Mess Express",
  price: 240,
  type: "nonveg",
  emoji: "🍳",
  image: "images/kari-dosa.jpg",
  desc: "Thick uthappam layered with spiced egg & shredded mutton chukka, served with salna."
},
      {
  id: "mdu2",
  name: "Famous Madurai Jigarthanda (Sealed Bottle)",
  kitchen: "Vilakkuthoon Specials",
  price: 95,
  type: "sweets",
  emoji: "🍨",
  image: "images/jigarthanda.jpg",
  desc: "Chilled almond gum (badam pisin), nannari syrup, thickened milk rabri & malai scoop."
},
      { id: "mdu3", name: "Bun Parotta (2 pcs) with Veg Kurma", kitchen: "Amma Mess Kitchen", price: 110, type: "veg", emoji: "🫓", image: "images/bun-parotta.jpg", desc: "Flaky, soft multi-layered Madurai bun parottas paired with aromatic coconut-cashew kurma." },
      { id: "mdu4", name: "Kola Urundai (Mutton Meatballs - 4 pcs)", kitchen: "Chettinad Pandiyan Grill", price: 195, type: "nonveg", emoji: "🧆", image: "images/kola-urundai.jpg", desc: "Crisp-fried spiced mutton & roasted gram balls with mint-coconut chutney." }
    ]
  },
  TPJ: {
    name: "Tiruchirappalli Junction (TPJ)",
    subtitle: "Cauvery delta banana-leaf meals & Srirangam temple-style puliyodharai.",
    items: [
      {
  id: "tpj1",
  name: "Srirangam Kovil Puliyodharai & Curd Rice",
  kitchen: "Cauvery Prasadam Kitchen",
  price: 105,
  type: "veg",
  emoji: "🍛",
  image: "images/puliyodharai.jpg",
  desc: "Sesame-tamarind temple rice paired with creamy tempered curd rice & mango pickle."
},
      { id: "tpj2", name: "Trichy Banana Leaf Full Meals", kitchen: "Rockfort Tiffin Room", price: 150, type: "veg", emoji: "🌿", image: "images/banana-leaf.jpg", desc: "Ponni rice, drumstick sambar, milagu rasam, poriyal, kootu, buttermilk & payasam." },
      { id: "tpj3", name: "Manapparai Murukku & Masala Chai Box", kitchen: "Delta Snack Express", price: 85, type: "sweets", emoji: "🥨", image: "images/murukku.jpg", desc: "Crunchy hand-twisted rice flour murukku with 2 cups of ginger-cardamom tea." }
    ]
  },
  CBE: {
    name: "Coimbatore Junction (CBE)",
    subtitle: "Kongunadu specialties—Arisi Paruppu Sadam, Nellore-style ghee roast & Mysore Pak.",
    items: [
      { id: "cbe1", name: "Kongunadu Arisi Paruppu Sadam", kitchen: "Annapoorna Trackside", price: 120, type: "veg", emoji: "🍲", image: "images/arisiparuppu-sadam.jpg", desc: "Comforting one-pot rice and toor dal tempered with shallots, garlic, cumin & ghee." },
      { id: "cbe2", name: "Pallipalayam Chicken & Parotta Combo", kitchen: "Kovai Kongu Mess", price: 210, type: "nonveg", emoji: "🍗", image: "images/chicken-parotta.jpg", desc: "Dry-roasted chicken tossed with coconut slivers & red chillies, served with 2 flaky parottas." },
      { id: "cbe3", name: "Ghee Mysore Pak (250g Gift Box)", kitchen: "Sri Krishna Sweets Express", price: 185, type: "sweets", emoji: "🟨", image: "images/mysore-pak.jpg", desc: "Melt-in-the-mouth gram flour & pure ghee fudge packed fresh at Coimbatore Jn." }
    ]
  },
  TEN: {
    name: "Tirunelveli Junction (TEN)",
    subtitle: "Thamarabharani riverfront delicacies & warm wheat halwa straight from Town.",
    items: [
      { id: "ten1", name: "Tirunelveli Nellai Ghee Wheat Halwa (250g)", kitchen: "Lala Mittai Kadai", price: 175, type: "sweets", emoji: "🍮", image: "images/nellai-ghee-wheat-halwa.jpg", desc: "Glossy, slow-cooked samba wheat & Thamarabharani water halwa glistening with pure ghee." },
      { id: "ten2", name: "Nellai Sodhi Kuzhambu & Idiyappam", kitchen: "Thamarabharani Kitchen", price: 130, type: "veg", emoji: "🍜", image: "images/nellai-sodhi-kuzhambu.jpg", desc: "Steamed string hoppers served with creamy coconut-milk vegetable sodhi & ginger chutney." },
      { id: "ten3", name: "Kutralam Border Parotta & Pepper Chicken", kitchen: "Shencottai Express", price: 205, type: "nonveg", emoji: "🥘", image: "images/kutralam-border-parotta.jpg", desc: "Thin, soft border parottas paired with fiery black-pepper chicken gravy." }
    ]
  },
  SA: {
    name: "Salem Junction (SA)",
    subtitle: "Quick 5-minute halt specials: Thattu Vadai Set & Yercaud spiced coffee.",
    items: [
      { id: "sa1", name: "Salem Thattu Vadai Set & Norukkal Box", kitchen: "Shevaroy Street Kitchen", price: 90, type: "veg", emoji: "🥙", image: "images/thattu-vadai.jpg", desc: "Crisp rice crackers sandwiched with beetroot-carrot masala, garlic chutney & tangy tamarind." },
      { id: "sa2", name: "Yercaud Hill Pepper Chicken Biryani", kitchen: "Salem Steel City Kitchen", price: 215, type: "nonveg", emoji: "🍛", image: "images/yercaud-pepper-chicken-biryani.jpg", desc: "Seeraga samba biryani infused with estate-grown Yercaud black pepper, raita & brinjal gravy." }
    ]
  },
  RMM: {
    name: "Rameswaram (RMM)",
    subtitle: "Pamban island coastal seafood meals & temple town tiffin specials.",
    items: [
      { id: "rmm1", name: "Pamban Island Meen Kuzhambu Meal", kitchen: "Dhanushkodi Coastal Kitchen", price: 230, type: "nonveg", emoji: "🐟", image: "images/pamban-fish-meal.jpg", desc: "Steamed ponni rice, tangy tamarind seer-fish curry, fish fry slice, and rasam." },
      { id: "rmm2", name: "Ramanathaswamy Kovil Pongal & Vadai", kitchen: "Agni Theertham Tiffins", price: 110, type: "veg", emoji: "🍲", image: "images/sambar-idli.jpg", desc: "Ghee-roasted ven pongal served with medu vada, sambar, and coconut chutney." }
    ]
  },
  CAPE: {
    name: "Kanniyakumari (CAPE)",
    subtitle: "Southernmost tip Nanjil puttu, kadala curry & coastal snacks.",
    items: [
      { id: "cape1", name: "Nanjil Puttu & Kadala Curry", kitchen: "Triveni Sangamam Kitchen", price: 125, type: "veg", emoji: "🥥", image: "images/puttu-kadala.jpg", desc: "Steamed red-rice coconut puttu served with spiced black chickpea curry and ripe banana." },
      { id: "cape2", name: "Cape Nethili Fish Fry & Parotta", kitchen: "Kovalam Shore Grill", price: 210, type: "nonveg", emoji: "🍤", image: "images/fish-meals2.jpg", desc: "Crispy spiced anchovy fry paired with 2 flaky parottas and onion salna." }
    ]
  }

};

// 2. Trackside Cultural Stories
const TRACKSIDE_STORIES = [
  {
    id: "story1",
    station: "Madurai Junction (MDU) • 11:45 PM",
    title: "The Midnight Kari Dosa Whistle on Platform 1",
    meta: "4 min read • Southern Railway Folklore",
    excerpt: "When the Pandian Express pulls into Madurai just before midnight, sleepy coaches suddenly wake to the sizzle of cast-iron tawas...",
    content: [
      "For decades, seasoned travellers on the Chennai Egmore – Madurai Pandian Superfast Express have set their alarms not for their destination, but for the 10-minute halt at Madurai Junction.",
      "Before mobile ordering existed, passengers leaned out of barred windows waving currency notes toward trusted platform vendors balancing steel carriers of steaming mutton salna and thick Kari Dosas.",
      "Thandavalam was born to preserve that exact magic—partnering directly with heritage kitchens near Vilakkuthoon so your Kari Dosa arrives hot at your berth without anyone risking a sprint as the guard’s green lamp swings."
    ]
  },
  {
    id: "story2",
    station: "Tirunelveli Junction (TEN) • 06:15 AM",
    title: "Why Tamirabarani Water Makes Halwa Shine",
    meta: "3 min read • Culinary Heritage",
    excerpt: "Ask any sweet-maker in Tirunelveli Town why their wheat halwa tastes different from anywhere else in India, and they point to the river...",
    content: [
      "Every morning, as the Nellai Express glides across the Tamirabarani bridge, copper cauldrons in Tirunelveli Town have already been stirred for hours.",
      "Locals swear that the mineral softness of the perennial Tamirabarani river—combined with hand-extracted samba wheat milk and pure ghee—gives Tirunelveli Halwa its unmistakable glossy sheen that never sticks to your fingers.",
      "Packed in grease-proof butter paper inside eco-boxes, a warm 250g pack has become the mandatory souvenir for anyone returning north toward Trichy or Chennai."
    ]
  },
  {
    id: "story3",
    station: "Arakkonam – Chennai Central (MAS) • 07:30 AM",
    title: "First Sip of Filter Kaapi Past Perambur",
    meta: "3 min read • Commuter Chronicles",
    excerpt: "Nothing signals arrival into Singara Chennai quite like the aroma of freshly roasted Peaberry beans and chicory...",
    content: [
      "As overnight trains from Coimbatore and Kochi cross Arakkonam and slow down past Perambur Loco Works, the morning breeze carries the unmistakable scent of degree filter coffee.",
      "At Thandavalam, our partner coffee houses brew fresh decoction 20 minutes before your train touches Chennai Central, sealing it in insulated flasks so your first sip tastes straight out of a Mylapore brass davara."
    ]
  }
];

// 3. Application State
let currentStation = "MAS";
let currentFilter = "all";
let cart = [];

// DOM Elements
const stationSelect = document.getElementById("stationSelect");
const coachSeatInput = document.getElementById("coachSeat");
const menuGrid = document.getElementById("menuGrid");
const storiesGrid = document.getElementById("storiesGrid");
const cartCountEl = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItemsContainer");

// Right below line 111 (const cartItemsContainer = ...)
const orangeStationBox = document.getElementById("YOUR_ORANGE_BOX_ID"); // replace with the exact id from index.html  

// Initialize App
function init() {
  renderMenu();
  renderStories();
  setupEventListeners();
} 
// Render Trackside Stories
function renderStories() {
  storiesGrid.innerHTML = TRACKSIDE_STORIES.map(story => `
    <article class="story-card">
      <div>
        <span class="story-station">${story.station}</span>
        <h4>${story.title}</h4>
        <p class="story-excerpt">${story.excerpt}</p>
      </div>
      <button class="read-story-btn" onclick="openStory('${story.id}')">Read Full Chronicle →</button>
    </article>
  `).join("");
}
// Render Menu Cards (with live item count stepper)
function renderMenu() {
  const stationData = STATION_MENUS[currentStation];
  document.getElementById("currentStationHeading").textContent = `Station Specials: ${stationData.name}`;
  document.getElementById("currentStationSub").textContent = stationData.subtitle;
  document.getElementById("liveStatus").innerHTML = `🟢 Kitchens open at <strong>${stationData.name}</strong> • Order at least 35 mins before arrival.`;

  // Right below line 140 in app.js:
  const orangeBox = document.getElementById("YOUR_ORANGE_BOX_ID"); // replace with the exact id from index.html
  if (orangeBox) orangeBox.textContent = stationData.name;

  const filteredItems = stationData.items.filter(item =>
    currentFilter === "all" ? true : item.type === currentFilter
  );

  menuGrid.innerHTML = filteredItems.map(item => {
    const inCart = cart.find(c => c.id === item.id);
    const qty = inCart ? inCart.qty : 0;

    const actionControl = qty > 0
      ? `<div class="card-stepper" aria-label="Quantity selector for ${item.name}">
           <button type="button" onclick="changeQty('${item.id}', -1)">−</button>
           <span>${qty}</span>
           <button type="button" onclick="changeQty('${item.id}', 1)">+</button>
         </div>`
      : `<button type="button" class="add-btn" onclick="addToCart('${item.id}')">+ Add to Berth</button>`;

    return `
      <article class="food-card">
        <div>
          <div class="food-banner" onclick="openDishModal('${item.id}')">
            <img
              src="${item.image}"
              alt="${item.name}"
              class="food-img"
              onerror="this.onerror=null; this.src='https://placehold.co/600x400/163026/fbbf24?text=${encodeURIComponent(item.name)}';"
            />
            <span class="diet-badge">
              <span class="dot ${item.type === 'nonveg' ? 'nonveg' : 'veg'}"></span>
              ${item.type === 'nonveg' ? 'NON-VEG' : item.type === 'sweets' ? 'SPECIAL' : 'PURE VEG'}
            </span>
            <span class="kitchen-tag">${item.kitchen}</span>
          </div>
          <div class="food-body">
            <h4 class="food-title">${item.name}</h4>
            <p class="food-desc">${item.desc}</p>
          </div>
        </div>
        <div class="food-body" style="padding-top:0;">
          <div class="food-footer">
            <span class="price">₹${item.price}</span>
            ${actionControl}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

stationSelect.addEventListener("change", (e) => {
    currentStation = e.target.value;
    renderMenu();
  });

// Cart Functions
window.addToCart = function(itemId) {
  const stationItems = STATION_MENUS[currentStation].items;
  const item = stationItems.find(i => i.id === itemId);
  if (!item) return;

  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, stationName: STATION_MENUS[currentStation].name, qty: 1 });
  }

  renderMenu();
  updateCartUI();
  triggerBagPop();
};

window.changeQty = function(itemId, delta) {
  const index = cart.findIndex(c => c.id === itemId);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  renderMenu();
  updateCartUI();
  if (delta > 0) triggerBagPop();
};

function triggerBagPop() {
  const bagBtn = document.getElementById("openCartBtn");
  if (!bagBtn) return;
  bagBtn.classList.remove("bump");
  void bagBtn.offsetWidth;
  bagBtn.classList.add("bump");
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;

  const stationName = STATION_MENUS[currentStation].name;
  const berth = coachSeatInput.value.trim() || "B2 - 42";
  document.getElementById("drawerDeliveryInfo").innerHTML =
    `Delivering to <strong>${stationName}</strong> • Coach <strong>${berth}</strong>`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="text-align:center; color:#57534e; margin-top:40px;">Your food bag is empty. Add hot delicacies from ${stationName}!</p>`;
    document.getElementById("cartFooter").classList.add("hidden");
    return;
  }

  document.getElementById("cartFooter").classList.remove("hidden");
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong style="font-size:0.9rem;">${item.name}</strong>
        <div style="font-size:0.78rem; color:#57534e;">₹${item.price} × ${item.qty}</div>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty('${item.id}', -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join("");

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const total = subtotal + 15; // ₹15 eco-packaging fee
  document.getElementById("subtotalAmt").textContent = `₹${subtotal}`;
  document.getElementById("totalAmt").textContent = `₹${total}`;
  document.getElementById("upiPayAmount").textContent = `₹${total}`;
}

// Open Story Modal
window.openStory = function(storyId) {
  const story = TRACKSIDE_STORIES.find(s => s.id === storyId);
  if (!story) return;

  document.getElementById("storyStationTag").textContent = story.station;
  document.getElementById("storyModalTitle").textContent = story.title;
  document.getElementById("storyModalMeta").textContent = story.meta;
  document.getElementById("storyModalBody").innerHTML = story.content.map(p => `<p>${p}</p>`).join("");
  document.getElementById("storyModal").classList.remove("hidden");
};

// Event Listeners
function setupEventListeners() {
  // Station dropdown change
  stationSelect.addEventListener("change", (e) => {
    currentStation = e.target.value;
    renderMenu();
    updateCartUI();
  });

  document.getElementById("findFoodBtn").addEventListener("click", () => {
    currentStation = stationSelect.value;
    renderMenu();
    document.getElementById("order-section").scrollIntoView({ behavior: "smooth" });
  });

  // Locator tabs (Station vs PNR)
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.mode;
      document.getElementById("stationMode").classList.toggle("hidden", mode !== "station");
      document.getElementById("pnrMode").classList.toggle("hidden", mode !== "pnr");
    });
  });

  // Simulated PNR / Train lookup
  document.getElementById("fetchPnrBtn").addEventListener("click", () => {
    const val = document.getElementById("pnrInput").value.trim();
    if (!val) {
      alert("Please enter a 10-digit PNR or Train number (e.g., 12637).");
      return;
    }
    currentStation = "MDU";
    stationSelect.value = "MDU";
    renderMenu();
    document.getElementById("liveStatus").innerHTML =
      `🟢 Matched Train <strong>12637 Pandian SF Exp</strong> • Next major food halt: <strong>Madurai Jn (MDU)</strong>`;
    document.getElementById("order-section").scrollIntoView({ behavior: "smooth" });
  });

  // Diet filters
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderMenu();
    });
  });

  // Cart Drawer toggle
  document.getElementById("openCartBtn").addEventListener("click", () => {
    updateCartUI();
    cartOverlay.classList.remove("hidden");
  });
  document.getElementById("closeCartBtn").addEventListener("click", () => cartOverlay.classList.add("hidden"));

  // UPI Modal flow
  document.getElementById("proceedUpiBtn").addEventListener("click", () => {
    cartOverlay.classList.add("hidden");

    // Read the exact payable amount (e.g., "₹125" -> "125")
    const rawTotal = document.getElementById("totalAmt").textContent.replace(/[^0-9.]/g, "") || "0";
    document.getElementById("upiPayAmount").textContent = "₹" + rawTotal;

    // Build standard NPCI UPI intent URI with pre-filled amount
    const upiId = "nivethitharajavel@okhdfcbank";
    const payeeName = encodeURIComponent("Thandavalam Train Delivery");
    const upiUri = `upi://pay?pa=${upiId}&pn=${payeeName}&am=${rawTotal}&cu=INR`;

    // Render scannable QR with locked-in amount
    const qrImg = document.getElementById("dynamicUpiQr");
    if (qrImg) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
    }

    document.getElementById("upiPaymentStep").classList.remove("hidden");
    document.getElementById("upiSuccessStep").classList.add("hidden");
    document.getElementById("upiModal").classList.remove("hidden");
  });

  document.getElementById("closeUpiBtn").addEventListener("click", () => {
    document.getElementById("upiModal").classList.add("hidden");
  });

  document.querySelectorAll(".upi-app-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".upi-app-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  document.getElementById("confirmPaymentBtn").addEventListener("click", () => {
    const stationName = STATION_MENUS[currentStation].name;
    const berth = coachSeatInput.value.trim() || "B2 - 42";
    const randomOtp = Math.floor(1000 + Math.random() * 9000);

    document.getElementById("deliveryOtp").textContent = randomOtp;
    document.getElementById("orderReceiptText").innerHTML =
      `Paid via UPI. Your hot meal from <strong>${stationName}</strong> will be handed over at <strong>Coach ${berth}</strong>.`;

    document.getElementById("upiPaymentStep").classList.add("hidden");
    document.getElementById("upiSuccessStep").classList.remove("hidden");
    cart = [];
    updateCartUI();
  });

  document.getElementById("doneOrderBtn").addEventListener("click", () => {
    document.getElementById("upiModal").classList.add("hidden");
  });

  // Story Modal close
  document.getElementById("closeStoryBtn").addEventListener("click", () => {
    document.getElementById("storyModal").classList.add("hidden");
  });
}

// Open Dish Full-Image & Nutrition Modal
window.openDishModal = function(itemId) {
  const item = STATION_MENUS[currentStation].items.find(i => i.id === itemId);
  if (!item) return;

  const overlay = document.getElementById("dishModalOverlay");
  if (!overlay) {
    alert("Missing #dishModalOverlay in index.html!");
    return;
  }

  const defaultMacros =
    item.type === "nonveg"
      ? { calories: 560, protein: "32g", carbs: "54g", fat: "22g", fiber: "4g" }
      : item.type === "sweets"
      ? { calories: 340, protein: "6g", carbs: "48g", fat: "14g", fiber: "2g" }
      : { calories: 410, protein: "12g", carbs: "62g", fat: "11g", fiber: "6g" };

  document.getElementById("dishModalImg").src = item.image || "images/logo.png";
  document.getElementById("dishModalImg").alt = item.name;
  document.getElementById("dishModalBadge").textContent =
    item.type === "nonveg" ? "NON-VEG" : item.type === "sweets" ? "SPECIAL" : "PURE VEG";
  document.getElementById("dishModalKitchen").textContent = item.kitchen;
  document.getElementById("dishModalTitle").textContent = item.name;
  document.getElementById("dishModalDesc").textContent = item.desc;
  document.getElementById("dishModalCalories").textContent = `${item.calories || defaultMacros.calories} kcal`;
  document.getElementById("dishModalProtein").textContent = item.protein || defaultMacros.protein;
  document.getElementById("dishModalCarbs").textContent = item.carbs || defaultMacros.carbs;
  document.getElementById("dishModalFat").textContent = item.fat || defaultMacros.fat;
  document.getElementById("dishModalFiber").textContent = item.fiber || defaultMacros.fiber;
  document.getElementById("dishModalPrice").textContent = `₹${item.price}`;

  document.getElementById("dishModalAddBtn").onclick = () => {
    addToCart(item.id);
    closeDishModal(null, true);
  };

  overlay.classList.add("open");
};

window.closeDishModal = function(event, force = false) {
  const overlay = document.getElementById("dishModalOverlay");
  if (overlay && (force || (event && event.target === overlay))) {
    overlay.classList.remove("open");
  }
};

init();

