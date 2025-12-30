// module  -- seperating ajs file
let users = [
    { id: 1, name: "Asha", email: "asha@gmail.com", role: "Admin" },
    { id: 2, name: "Ravi", email: "ravi@gmail.com", role: "User" },
    { id: 3, name: "Neha", email: "neha@gmail.com", role: "Editor" },
]; 

let arr = [10, 20, 30, 40, 50];
 let arrofObj = [{ name: "ram", age: 22 }, { name: "seetha", age: 25 }]
let arrOfObj = [
    { id: 1, name: "Ram", age: 22, course: "React" },
    { id: 2, name: "Seetha", age: 21, course: "Java" },
    { id: 3, name: "Arjun", age: 23, course: "Node" }
];
let products = [
    { id: 1, name: "Laptop", price: 55000, inStock: true },
    { id: 2, name: "Mobile", price: 18000, inStock: false },
    { id: 3, name: "Headphones", price: 2000, inStock: true }
];
let menu = [
    { id: 1, item: "Burger", price: 120, veg: false },
    { id: 1, item: "Paneer Pizza", price: 250, veg: true },
    { id: 1, item: "Frech Fries", price: 90, veg: true }
];
let employees = [
    { id: 1, name: "Raj", skills: ["HTML", "CSS", "JS"] },
    { id: 2, name: "Anitha", skills: ["React", "Node"] }
];   

// one variable per file -- default export  syntax:  export default users

// more than one file -- named export  syntax : export {users,arr,arrofObj};
export {users,arr,arrofObj,arrOfObj,menu,products,employees};