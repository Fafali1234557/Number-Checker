function isPositive(number){
    if (number > 0) {
        return true;
    }
}

function isNegative(number){
    if (number < 0){
        return true;    
    }
}

function isZero(number){
    if (number === 0){
        return true;
    }
}

function isEven(number){
    if (number % 2 === 0){
        return true;
    }
}

function describeNumber(number){
   return {
    positive: isPositive(number),
    negative: isNegative(number),
    zero: isZero(number),
    even: isEven(number),
    odd: !isEven(number)    
   }
       
}
describeNumber(5);
