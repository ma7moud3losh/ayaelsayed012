const productsContainer = document.getElementById("products");
const addBtn = document.getElementById("add-btn");

const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
const descInput = document.getElementById("description");

// جلب المنتجات عند تحميل الصفحة
function fetchProducts(){
    fetch("https://aya-store-backend.onrender.com/api/products")
        .then(res => res.json())
        .then(products => {
            productsContainer.innerHTML = "";
            products.forEach(p => {
                const div = document.createElement("div");
                div.innerHTML = `
                    <span>${p.name} - ${p.price} جنيه</span>
                    <button onclick="deleteProduct('${p._id}')">احذف</button>
                `;
                productsContainer.appendChild(div);
            });
        });
}

// إضافة منتج
const name = nameInput.value;
const price = parseInt(priceInput.value);
const description = descInput.value;
const imageFile = document.getElementById("image").files[0]; // الصورة من جهازك

const formData = new FormData();
formData.append("name", name);
formData.append("price", price);
formData.append("description", description);
formData.append("image", imageFile); // ارفاق الصورة

fetch("https://aya-store-backend.onrender.com/api/products", {
    method: "POST",
    body: formData
})
.then(res => res.json())
.then(() => {
    fetchProducts();
    nameInput.value = "";
    priceInput.value = "";
    descInput.value = "";
    document.getElementById("image").value = "";
    alert("تم إضافة المنتج ✅");
});

// حذف منتج
function deleteProduct(id){
    fetch(`https://aya-store-backend.onrender.com/api/products/${id}`, { method: "DELETE" })
        .then(res => res.json())
        .then(() => {
            fetchProducts();
            alert("تم حذف المنتج ❌");
        });
}

// تحميل المنتجات عند فتح الصفحة
fetchProducts();
