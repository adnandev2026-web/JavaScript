
function getData() {
    if(Math.random()>0.5){

        throw new Error("something went wrong")
    }
    return "data"
} 

let loader = false;
try{
    console.log(1)
    loader = true
    getData()
    console.log(2)
}catch(err){
    console.log(err.message)
} finally{
    loader = false
    console.log("finally")
}

console.log(loader)

