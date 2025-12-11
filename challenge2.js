function challenge2() {
    let array = [5,4,3,2,1];
    // Your code
    for(let i = 0; i < array.length/2; i++){
        let j = array.length-1-i;
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

console.log(challenge2());
