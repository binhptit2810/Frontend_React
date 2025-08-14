function combine<T, U>(a: T, b: U): T & U {
    return { ...a, ...b };
}
const obj1 = { name: "Binh", age: 18 };
const obj2 = { address: "Ha Noi", isStudent: true };
const result = combine(obj1, obj2);
console.log(result);
