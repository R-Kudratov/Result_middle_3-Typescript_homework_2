var totalPrice = function (_a) {
    var price = _a.price, discount = _a.discount, isInstallment = _a.isInstallment, months = _a.months;
    var finalPrice;
    var priceWithDiscount = price - price * (discount / 100);
    if (!isInstallment) {
        finalPrice = priceWithDiscount;
    }
    else {
        finalPrice = priceWithDiscount / months;
    }
    return finalPrice;
};
var price = totalPrice({
    price: 100000,
    discount: 25,
    isInstallment: true,
    months: 12,
});
console.log(price);
