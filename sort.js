const numbers = [5, 2, 8, 1, 9];
const fruits =['Banana', 'apple', 'Cherry' , 'date'];


const sortNumber=numbers.sort((a,b)=>a-b);
// console.log(sortNumber);

const sortFruits=fruits.sort((a,b)=>a.localeCompare(b));
// console.log(sortFruits);



//Nested array flat
const arr=[1,2,3,[4,5,[6,7]]];
const flatArr=arr.flat(Infinity);
// console.log(flatArr);




const tagsFromPosts=[
    ['javaScript', 'react','css','Python'],
    ['node','express','css',['javaScript']],
    ['python', 'django','React'],
];


const filterTags=[...new Set(tagsFromPosts.flat(Infinity))];

console.log(filterTags.sort((a, b) => a.localeCompare(b)));
  

