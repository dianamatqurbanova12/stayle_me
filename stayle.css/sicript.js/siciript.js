
// Mobil menyu
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

// Menyu bosilganda yopish
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navbar").classList.remove("active");
    });
});

// Mahsulot buyurtma qilish
function orderProduct(productName) {
    alert(productName + " mahsulotini tanladingiz! Buyurtma uchun biz bilan bog'laning.");
}

// Aloqa formasi
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Xabaringiz qabul qilindi! Tez orada siz bilan bog'lanamiz.");

    this.reset();
});
