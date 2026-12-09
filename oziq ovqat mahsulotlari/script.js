// 50 ta oziq-ovqat mahsulotlari ro'yxati (haqiqiy fotosuratlar bilan)
const products = [
    // --- MEVA VA SABZAVOTLAR (10 ta) ---
    { id: 1, name: "Qizil Olma (Sarxil)", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 14000, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Banan (Ekvador)", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 22000, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Yangi Pomidor", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 15000, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Bodring (Issiqxona)", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 13000, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Sariq Kartoshka", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 6500, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Qizil Sabzi", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 5000, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Apelsin (Shirin)", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 24000, image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80" },
    { id: 8, name: "Qulupnay (Sarxil)", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "500 gr", price: 25000, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80" },
    { id: 9, name: "Uzum (Oq husayni)", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 19000, image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80" },
    { id: 10, name: "Bulg‘or Qalampiri", category: "fruits", categoryName: "Meva va sabzavotlar", unit: "1 kg", price: 16000, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80" },

    // --- SUT MAHSULOTLARI (10 ta) ---
    { id: 11, name: "Tabiiy Qishloq Suti", category: "dairy", categoryName: "Sut mahsulotlari", unit: "1 litr", price: 11000, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80" },
    { id: 12, name: "Qaymoq (25% yog‘li)", category: "dairy", categoryName: "Sut mahsulotlari", unit: "400 gr", price: 16500, image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=600&q=80" },
    { id: 13, name: "Pishloq (Golland)", category: "dairy", categoryName: "Sut mahsulotlari", unit: "300 gr", price: 28000, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=600&q=80" },
    { id: 14, name: "Sariyog‘ (Tabiiy 82.5%)", category: "dairy", categoryName: "Sut mahsulotlari", unit: "200 gr", price: 22000, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80" },
    { id: 15, name: "Tvorog (5% yog‘li)", category: "dairy", categoryName: "Sut mahsulotlari", unit: "500 gr", price: 17000, image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=600&q=80" },
    { id: 16, name: "Kefir (Bio 2.5%)", category: "dairy", categoryName: "Sut mahsulotlari", unit: "1 litr", price: 12500, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80" },
    { id: 17, name: "Mevali Yogurt (Qulupnay)", category: "dairy", categoryName: "Sut mahsulotlari", unit: "250 gr", price: 8500, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80" },
    { id: 18, name: "Brinza Pishlog‘i", category: "dairy", categoryName: "Sut mahsulotlari", unit: "350 gr", price: 21000, image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=600&q=80" },
    { id: 19, name: "Mozzarella Pishlog‘i", category: "dairy", categoryName: "Sut mahsulotlari", unit: "250 gr", price: 26000, image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80" },
    { id: 20, name: "Ayron (Salqin ichimlik)", category: "dairy", categoryName: "Sut mahsulotlari", unit: "1 litr", price: 9000, image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80" },

    // --- ICHIMLIKLAR (10 ta) ---
    { id: 21, name: "Tabiiy Apelsin Sharbati", category: "drinks", categoryName: "Ichimliklar", unit: "1 litr", price: 18000, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80" },
    { id: 22, name: "Gazlanmagan Toza Suv", category: "drinks", categoryName: "Ichimliklar", unit: "1.5 litr", price: 4000, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80" },
    { id: 23, name: "Olma Sharbati (100%)", category: "drinks", categoryName: "Ichimliklar", unit: "1 litr", price: 15500, image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?auto=format&fit=crop&w=600&q=80" },
    { id: 24, name: "Ko‘k Choy (Qadoqlangan)", category: "drinks", categoryName: "Ichimliklar", unit: "200 gr", price: 14000, image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80" },
    { id: 25, name: "Qora Choy (Earl Grey)", category: "drinks", categoryName: "Ichimliklar", unit: "200 gr", price: 16000, image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=600&q=80" },
    { id: 26, name: "Qovurilgan Donli Qahva", category: "drinks", categoryName: "Ichimliklar", unit: "250 gr", price: 45000, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80" },
    { id: 27, name: "Yaxna Limonli Choy (Ice Tea)", category: "drinks", categoryName: "Ichimliklar", unit: "1.25 litr", price: 11000, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80" },
    { id: 28, name: "Gazlangan Ichimlik (Kola)", category: "drinks", categoryName: "Ichimliklar", unit: "1.5 litr", price: 12000, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80" },
    { id: 29, name: "Anor Sharbati (Tabiiy)", category: "drinks", categoryName: "Ichimliklar", unit: "1 litr", price: 21000, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80" },
    { id: 30, name: "Mineral Gazli Suv", category: "drinks", categoryName: "Ichimliklar", unit: "1 litr", price: 5000, image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80" },

    // --- NON VA PISHIRIQLAR (8 ta) ---
    { id: 31, name: "Issiq Tandir Noni", category: "bakery", categoryName: "Non va pishiriqlar", unit: "1 dona", price: 5000, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80" },
    { id: 32, name: "Kruassan (Shokoladli)", category: "bakery", categoryName: "Non va pishiriqlar", unit: "1 dona", price: 9500, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
    { id: 33, name: "Baton Non (Kesilgan)", category: "bakery", categoryName: "Non va pishiriqlar", unit: "400 gr", price: 6000, image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80" },
    { id: 34, name: "Qora Javdar Noni", category: "bakery", categoryName: "Non va pishiriqlar", unit: "450 gr", price: 7500, image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80" },
    { id: 35, name: "Suli Yormasi Pechenyesi", category: "bakery", categoryName: "Non va pishiriqlar", unit: "500 gr", price: 18000, image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80" },
    { id: 36, name: "Shokoladli Keks (Maffin)", category: "bakery", categoryName: "Non va pishiriqlar", unit: "4 dona", price: 22000, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80" },
    { id: 37, name: "Lavash Xamiri (Yupqa)", category: "bakery", categoryName: "Non va pishiriqlar", unit: "5 dona", price: 11000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80" },
    { id: 38, name: "Asalli Tort Bo‘lagi (Medovik)", category: "bakery", categoryName: "Non va pishiriqlar", unit: "250 gr", price: 24000, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" },

    // --- GO'SHT VA TUXUM (6 ta) ---
    { id: 39, name: "Mol Go‘shti (Lahm)", category: "meat", categoryName: "Go‘sht va tuxum", unit: "1 kg", price: 95000, image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=80" },
    { id: 40, name: "Tovuq Filesi (Sovutilgan)", category: "meat", categoryName: "Go‘sht va tuxum", unit: "1 kg", price: 46000, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80" },
    { id: 41, name: "Tovuq Tuxumi (1-toifa)", category: "meat", categoryName: "Go‘sht va tuxum", unit: "10 dona", price: 15000, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80" },
    { id: 42, name: "Qo‘y Go‘shti (Qovurg‘a)", category: "meat", categoryName: "Go‘sht va tuxum", unit: "1 kg", price: 98000, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
    { id: 43, name: "Mol Go‘shti Qiymasi", category: "meat", categoryName: "Go‘sht va tuxum", unit: "1 kg", price: 82000, image: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=600&q=80" },
    { id: 44, name: "Dudlangan Kolbasa", category: "meat", categoryName: "Go‘sht va tuxum", unit: "500 gr", price: 38000, image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=600&q=80" },

    // --- OZIQ-OVQAT VA SHIRINLIKLAR (6 ta) ---
    { id: 45, name: "Lazer Guruch (Xorazm)", category: "grocery", categoryName: "Oziq-ovqat va shirinlik", unit: "1 kg", price: 24000, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80" },
    { id: 46, name: "Kungaboqar Yog‘i (Tozalangan)", category: "grocery", categoryName: "Oziq-ovqat va shirinlik", unit: "1 litr", price: 19500, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80" },
    { id: 47, name: "Makaron (Spagetti)", category: "grocery", categoryName: "Oziq-ovqat va shirinlik", unit: "450 gr", price: 9500, image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80" },
    { id: 48, name: "Tabiiy Tog‘ Asali", category: "grocery", categoryName: "Oziq-ovqat va shirinlik", unit: "500 gr", price: 45000, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80" },
    { id: 49, name: "Sutli Shokolad Plitkasi", category: "grocery", categoryName: "Oziq-ovqat va shirinlik", unit: "100 gr", price: 14500, image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80" },
    { id: 50, name: "Grechka (Marjumak yormasi)", category: "grocery", categoryName: "Oziq-ovqat va shirinlik", unit: "1 kg", price: 13500, image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=600&q=80" }
];

// Zaxira rasm (agar birorta rasm yuklanmay qolsa, bo'sh qolmasligi uchun)
const fallbackImage = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const noResult = document.getElementById("noResult");

// Savatcha elementlari
const cartModal = document.getElementById("cartModal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartModal = document.getElementById("closeCartModal");
const cartCount = document.getElementById("cartCount");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const orderForm = document.getElementById("orderForm");

// Login Modal elementlari
const loginModal = document.getElementById("loginModal");
const openLoginBtn = document.getElementById("openLoginBtn");
const closeLoginModal = document.getElementById("closeLoginModal");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const userGreeting = document.getElementById("userGreeting");

let currentCategory = "all";
let searchQuery = "";
let cart = [];

// Narxni chiroyli ko'rinishga keltirish
function formatPrice(price) {
    return price.toLocaleString("uz-UZ") + " so‘m";
}

// Mahsulotlarni ekranga chiqarish
function renderProducts() {
    productGrid.innerHTML = "";

    const filtered = products.filter(item => {
        const matchesCategory = currentCategory === "all" || item.category === currentCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        noResult.style.display = "block";
        return;
    } else {
        noResult.style.display = "none";
    }

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <button class="fav-btn" title="Sevimlilarga qo'shish">&#10084;</button>
            <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='${fallbackImage}'">
            <div class="product-info">
                <div>
                    <span class="product-category">${item.categoryName}</span>
                    <h3 class="product-title">${item.name}</h3>
                    <p class="product-unit">O‘lchovi: ${item.unit}</p>
                </div>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(item.price)}</span>
                    <button class="btn-add" onclick="addToCart(${item.id})">+ Savatchaga</button>
                </div>
            </div>
        `;

        const favBtn = card.querySelector(".fav-btn");
        favBtn.addEventListener("click", () => {
            favBtn.classList.toggle("liked");
        });

        productGrid.appendChild(card);
    });
}

// Savatchaga qo'shish
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
}

// Savatchadan o'chirish
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// Savatcha ko'rinishini yangilash
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);

    cartList.innerHTML = "";
    if (cart.length === 0) {
        cartList.innerHTML = "<li>Savatchangiz hozircha bo‘sh.</li>";
        return;
    }

    cart.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${item.name} (${item.qty} x ${formatPrice(item.price)})</span>
            <button class="remove-item" onclick="removeFromCart(${item.id})">O‘chirish</button>
        `;
        cartList.appendChild(li);
    });
}

// Toifalar bo'yicha filtrlash
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.getAttribute("data-category");
        renderProducts();
    });
});

// Jonli qidiruv
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

// Savatcha modalini ochish va yopish
openCartBtn.addEventListener("click", () => {
    updateCartUI();
    cartModal.style.display = "flex";
});

closeCartModal.addEventListener("click", () => {
    cartModal.style.display = "none";
});

// Kirish (Login) oynasini boshqarish
openLoginBtn.addEventListener("click", () => {
    loginError.style.display = "none";
    loginModal.style.display = "flex";
});

closeLoginModal.addEventListener("click", () => {
    loginModal.style.display = "none";
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const loginVal = document.getElementById("loginInput").value.trim();
    const passVal = document.getElementById("passwordInput").value.trim();

    if (passVal.length < 4) {
        loginError.textContent = "Parol kamida 4 ta belgidan iborat bo‘lishi kerak!";
        loginError.style.display = "block";
        return;
    }

    loginModal.style.display = "none";
    openLoginBtn.style.display = "none";
    userGreeting.textContent = `Xush kelibsiz, ${loginVal}!`;
    userGreeting.style.display = "inline-block";
    loginForm.reset();
});

// Oynadan tashqariga bosilganda modallarni yopish
window.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.style.display = "none";
    if (e.target === loginModal) loginModal.style.display = "none";
});

// Buyurtma yuborish
orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) {
        alert("Iltimos, avval savatchaga mahsulot qo‘shing!");
        return;
    }
    const name = document.getElementById("userName").value;
    alert(`Rahmat, ${name}! Buyurtmangiz qabul qilindi. Kuryerimiz tez orada bog‘lanadi.`);
    cart = [];
    updateCartUI();
    orderForm.reset();
    cartModal.style.display = "none";
});

// Dastlabki yuklash
renderProducts();
updateCartUI();