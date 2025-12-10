function countSpace(text){
    let space=1;
    for(let i=0;i< text.length;i++){
        if(text[i]==" "){
            space++;
        }
    }
    return space;

}
console.log(countSpace("Hello World"));
console.log(countSpace("this is the best day"));
console.log(countSpace("a bb cc ddd eee"));