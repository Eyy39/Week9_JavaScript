function challenge4(text,char) {
    let count = 0;
    // Your code
    for(let i = 0; i < text.length; i++){
        if(char == text[i]){
            count++;
        }
    }
    return count;
}
let text = "aaa bbb a";
let char = 'a';
console.log(challenge4(text,char));
