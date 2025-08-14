function reverseArray<T>(arr: T[]): T[] {
    let reversed: T[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    return reversed;
}
let numbers = [1, 2, 3];
console.log(reverseArray(numbers));
let strings = ["A","B","C"];
console.log(reverseArray(strings));
