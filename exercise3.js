let array=[10,20,30,40];
let sum=0;
let avr=0;
for(let i=0;i<array.length;i++){
    sum+=array[i];
}
avr= sum/array.length;
console.log("Average is" + avr);