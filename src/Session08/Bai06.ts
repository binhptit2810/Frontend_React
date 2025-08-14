function findElement<T>(arr: Array<T>, value: T): T | undefined {
    for (let i = 0; i < arr.length; i++){
        if (arr[i] === value){
            return arr[i]; 
        }
    }
    return undefined
}
let arr1 = [1, 2, 3, 4, 5];
let value1 = 4
const result1 = findElement(arr1, value1);
console.log(result1);
