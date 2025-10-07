const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const checkoutBtn = document.getElementById("checkout");

let cart = [];

// جلب المنتجات من الباك اند
fetch("https://aya-store-backend.onrender.com/api/products")
    .then(res => res.json())
    .then(products => {
        products.forEach(product => {
            const div = document.createElement("div");
            div.className = "product";
            div.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price} جنيه</p>
                <button onclick="addToCart('${product._id}', '${product.name}', ${product.price})">أضف للسلة</button>
            `;
            productsContainer.appendChild(div);
        });
    });

function addToCart(id, name, price){
    cart.push({ id, name, price });
    renderCart();
}

function renderCart(){
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        const div = document.createElement("div");
        div.textContent = `${item.name} - ${item.price} جنيه`;
        cartItems.appendChild(div);
        total += item.price;
    });
    totalEl.textContent = total;
}

// إرسال الطلب
checkoutBtn.addEventListener("click", () => {
    const customerName = prompt("اكتب اسمك");
    const customerPhone = prompt("اكتب رقم الهاتف");
    fetch("https://aya-store-backend.onrender.com/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, customerPhone, products: cart, total: parseInt(totalEl.textContent) })
    }).then(res => res.json())
    .then(data => {
        alert("تم استلام الطلب ✅");
        cart = [];
        renderCart();
    });
});
