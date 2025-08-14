function checkArray<T>(arr:T[],condition :(item :T)=> boolean):T | undefined{
    for (const item of arr) {
        if(condition(item) )return item
    }
    return undefined

}
const number1 = [1,2,3,4,5]
const firstEven = checkArray(number1,(item)=>item %2 ==0)
console.log(firstEven)