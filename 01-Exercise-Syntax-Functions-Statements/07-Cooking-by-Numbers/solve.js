function solve (num, op1, op2, op3, op4, op5) {

    let currentNum = parseInt(num);
    let outputString = ''

    if (op1 === 'chop') {
        currentNum = currentNum / 2;
    } else if (op1 === 'dice') {
        currentNum = currentNum ** (1/2);
    } else if (op1 === 'spice') {
        currentNum ++;
    } else if (op1 === 'bake') {
        currentNum = currentNum * 3;
    } else if (op1 === 'fillet') {
        currentNum = currentNum * 0.8;
    }

    outputString += `${currentNum}\n`

    if (op2 === 'chop') {
        currentNum = currentNum / 2;
    } else if (op2 === 'dice') {
        currentNum = currentNum ** (1/2);
    } else if (op2 === 'spice') {
        currentNum ++;
    } else if (op2 === 'bake') {
        currentNum = currentNum * 3;
    } else if (op2 === 'fillet') {
        currentNum = currentNum * 0.8;
    }

    outputString += `${currentNum}\n`

    if (op3 === 'chop') {
        currentNum = currentNum / 2;
    } else if (op3 === 'dice') {
        currentNum = currentNum ** (1/2);
    } else if (op3 === 'spice') {
        currentNum ++;
    } else if (op3 === 'bake') {
        currentNum = currentNum * 3;
    } else if (op3 === 'fillet') {
        currentNum = currentNum * 0.8;
    }

    outputString += `${currentNum}\n`

    if (op4 === 'chop') {
        currentNum = currentNum / 2;
    } else if (op4 === 'dice') {
        currentNum = currentNum ** (1/2);
    } else if (op4 === 'spice') {
        currentNum ++;
    } else if (op4 === 'bake') {
        currentNum = currentNum * 3;
    } else if (op4 === 'fillet') {
        currentNum = currentNum * 0.8;
    }

    outputString += `${currentNum}\n`

    if (op5 === 'chop') {
        currentNum = currentNum / 2;
    } else if (op5 === 'dice') {
        currentNum = currentNum ** (1/2);
    } else if (op5 === 'spice') {
        currentNum ++;
    } else if (op5 === 'bake') {
        currentNum = currentNum * 3;
    } else if (op5 === 'fillet') {
        currentNum = currentNum * 0.8;
    }

    outputString += `${currentNum}\n`

    console.log(outputString.trim())
}

solve('9', 'dice', 'spice', 'chop', 'bake', 'fillet')

