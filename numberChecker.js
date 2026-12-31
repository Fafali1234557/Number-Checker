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
    if (isPositive(number)){
        return "positive";
    }   
    if (isNegative(number)){
        return "negative";
    }
    if (isZero(number)){
        return "zero";
    }   
}