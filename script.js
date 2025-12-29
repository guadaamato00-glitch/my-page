const searchInput = document.querySelector("header input");
const products = document.querySelectorAll(".card");

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    products.forEach(product => {
        const productName = product.querySelector("h3").textContent.toLowerCase();
        
        if (productName.includes(searchText)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});
const cartCount = document.getElementById("cart-count");
let count = 0;

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        count++;
        cartCount.textContent = count;
        
        btn.textContent = "Agregado ✓";
        btn.style.background = "var(--rosa)";
        setTimeout(() => {
            btn.textContent = "Comprar";
            btn.style.background = "var(--lavanda-dark)";
        }, 1500);
    });
});
