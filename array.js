let moment = "bola";
console.log(typeof moment);

const valeu = 5;

console.log(typeof valeu);

let age = true;
console.log( typeof age);

const num = [5, 10, 15, 20, 25, 30];

const remark = moment+' ' + 'randomly choose the number'+' '+ num[1];
console.log(remark);
// template literal (back tick  use $ to call string)``

const result = `${moment} randomly choose the number ${num[4]}`;
console.log(result);
const one = num[2];
console.log(one);

const fruit =['apple','orange','pear','guava', 'banana'];

const food = `my name is ${moment} my favourite fruit is ${fruit[2]}`;
console.log(food);
//push to add items to the rightside of array
//pop to remove item to the rightside of array
//shift is to remove items from the leftside of array
//unshift is to add item to the leftside of array
num.unshift(35);
console.log(num);
//looping
console.log(num.length);

//For loop/Forof loop/while loop
for(let i=0; i<num.length; i++){
const outcome = num[i]+2
console.log(outcome);
};

for(let i=0; i<fruit.length; i++){
const outcomer =`${moment} love ${fruit[i]+1}`;
console.log(outcomer);


}