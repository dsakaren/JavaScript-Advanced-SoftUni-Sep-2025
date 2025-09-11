function findGCD(num1, num2) {

    let smallest = Math.min(num1, num2)

    for ( let i=smallest; i > 0; i-- ) {
        if ( num1 % i === 0 && num2 % i === 0 ) {
            console.log(i)
            return
        }
    }
    
}


findGCD(15, 5)
findGCD(2154, 458)