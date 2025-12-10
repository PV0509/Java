
function countChar(text, char){
    let count=0;
    for(let i=0;i<text.length;i++){
    if(text[i]===char){
         count++;

    }
   
}
return count;

}

console.log(countChar("hello world", "o"));
console.log(countChar("aaa bb a", "a"));
console.log(countChar("abc","d"));