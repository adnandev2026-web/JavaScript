const numbers = [1, 2, 3, 4, 5];

const result = numbers.reduce((acc, curr)=>{
    if(curr>3){
        acc.push(curr);
    }
    return acc
}, [])

console.log(result)