function calculateTax(amount){
    const taxrate = amount*0.1;
    return taxrate;
}
function convertToUppercase(text){
    return text.toUppercase();
}
function findMaximum(num1, num2){
    return Math.max(num1,num2);
}

function isPalindrome(word){
    const reverse = word.split(``).reverse().join(``);
    return word === reverse;
}
function calculateDiscountedPrice(originalPrice,discountPercentage){
    const discount = originalPrice * (discountPercentage/100);
        return originalPrice - discount;
    
}
// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };