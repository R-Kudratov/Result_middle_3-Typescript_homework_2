type totalPricePropsType = {
    price: number
    discount: number
    isInstallment: boolean
    months: number
}

const totalPrice = ({
    price,
    discount,
    isInstallment,
    months,
}: totalPricePropsType): number => {
    let finalPrice: number

    const priceWithDiscount: number = price - price * (discount / 100)

    if (!isInstallment) {
        finalPrice = priceWithDiscount
    } else {
        finalPrice = priceWithDiscount / months
    }

    return finalPrice
}

const price = totalPrice({
    price: 100000,
    discount: 25,
    isInstallment: true,
    months: 12,
})
console.log(price)
