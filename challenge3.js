function challenge3(array) {
    let sum = 0;
    // Your code
    for(let i = 0; i < array.length; i++){
        sum += array[i];
    }
    let average = sum/ array.length;
    if(array.length == 0){
        return 0;
    }
    return average;
}
let array = [85, 90, 78, 92];
console.log(challenge3(array));
