function calculateDiscount() {
    let purchaseAmount = Number(document.getElementById("purchaseAmount").value);
    let hasCoupon = document.getElementById("hasCoupon").value;

    let discountPercentage = 0;

    if (purchaseAmount > 100) {
        discountPercentage = 20;

    } else if (purchaseAmount > 50) {
        discountPercentage = 10;
    }
    if (hasCoupon === "yes") {
        discountPercentage += 5;
    }

    let finalPrice = purchaseAmount - (purchaseAmount * discountPercentage / 100);

    document.getElementById("result").textContent =
        "Precio final: $" + finalPrice.toFixed(2);
}