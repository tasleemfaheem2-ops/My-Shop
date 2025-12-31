const products = [
    { name: "Gaming Laptop", price: 999, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop" },
    { name: "Wireless Buds", price: 149, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop" },
    { name: "Smart Watch", price: 199, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop" }
];

let count = 0;
const container = document.getElementById('product-container');

products.forEach(p => {
    container.innerHTML += `
        <div class="product">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button class="add-btn" onclick="add()">Add to Cart</button>
        </div>
    `;
});

function add() {
    count++;
    document.getElementById('cart-count').innerText = count;
}