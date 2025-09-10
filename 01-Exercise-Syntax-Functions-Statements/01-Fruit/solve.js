function calcMoney(fruitType, fruitWeight, pricePerKg) {
    let result = ''
    let money = fruitWeight / 1000 * pricePerKg;

    result = `I need $${(money).toFixed(2)} to buy ${(fruitWeight/1000).toFixed(2)} kilograms ${fruitType}.`

    console.log(result)
}

calcMoney('orange', 2500, 1.80)
calcMoney('apple', 1563, 2.35)