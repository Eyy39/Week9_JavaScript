function challenge5(text) {
    if (text.length === 0) {
        return 0;
    }
    let count = 0;
    let isWord = false;
    // Your code
    for(let i = 0; i < text.length; i++){
        if(!isWord && text[i] != ' '){
            isWord = true;
            count++;
        }else if(text[i] == ' '){
            isWord = false;
        }
    }
    return count;
}
let text = "this is the best day";
console.log(challenge5(text));
