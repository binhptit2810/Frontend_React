function flatten<T>(arr: T[][]): T[] {
    let result: T[] = [];
    for (let i = 0; i < arr.length; i++) {
        result = result.concat(arr[i]);
    }
    return result;
}
let arrNumber = [[1,2],[3,4],[5,6]]
console.log(flatten(arrNumber))
let arrStr = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']]
console.log(flatten(arrStr))