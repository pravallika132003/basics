console.log("Hiii");
// syntax  import reference from "where"
import React from "react";
import ReactDOM from "react-dom/client";   // modules (import and export are the modules)
import {users,arr,arrofObj,arrOfObj,menu,products,employees} from "./db"; // or  (./db.js)
console.log(React);
console.log(ReactDOM);

// without jsx
// let h1 = React.createElement("h1",null,"Welcome to react");
// with jsx
// let h1=<h1>Welcome to react </h1>
// with jsx rules
// let h1=<React.Fragment>
//     <h1>Welcome to <br></br>React</h1>
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, debitis.</p>
// </React.Fragment>

let css = { color: "darkblue", textAlign: "center", backgroundColor: "lightblue", borderRadius: 10 };
let name = "ram", age = 22;


let h1 = <>
    <h1 style={css}>Welcome to <br></br>React</h1>
    <p style={{ backgroundColor: "lightcoral", color: "white", fontSize: 30 }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, debitis.</p>
    <button>Click Me {2 + 6}</button>
    <h4> my name is {name} my age is {age} <br></br>  {"Deepa".toUpperCase()}</h4>
    <ul>
        {arr.map(items => <li>{items}</li>)}
    </ul>
    <ol>
        {arrofObj.map(obj => (  // u can wrap in a paranthesis before sugar tags its optional
            <>
                <li>{obj.name}</li>
                <li>{obj.age}</li>
            </>
        ))}
    </ol>
    <ul>
        {arrOfObj.map(b => <li>{b.name} - {b.age} - {b.course} </li>)}
        {/* { {arrOfObj.map(b => <li>{b.name}{" - "} {b.age}{" - "}{b.course} </li>)} //in this case - is acts like subtraction symbol } */}
    </ul>
    <div>
        {products.map(res => <>
            <h2>{res.name}</h2>
            <h3>Price: ₹{res.price}</h3>
            <h3>Status: {res.inStock ? "Available" : "Out of Stock"}</h3>
        </>
        )}
    </div>

    <ul>
        {menu.map(m => <li>{m.item} - ₹{m.price} - {m.veg ? "Veg🟢" : "Non-Veg🔴"}</li>)}
    </ul>

    <div>
        {employees.map(emp => <>
            <h3>{emp.name}</h3>
            <ul>
                {emp.skills.map(sk => <li>{sk}</li>)}
            </ul>
        </>)}
    </div>
    <div>
        <table border="1">
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
            </tr>
            {users.map(res => 
            <tr>
                <td>{res.name}</td>
                <td>{res.email}</td>
                <td>{res.role}</td>
            </tr>)}

        </table>
    </div>
</>    

/*let imageurl = [
    { id: 1, title: "Wireless Headphones", url: "https://w7.pngwing.com/pngs/899/366/png-transparent-jbl-t450-headphones-wireless-audio-headphones-thumbnail.png", price: 2499, category: "Electronics", raitng: 4.5, instock: true },
    { id: 2, title: "Smart Watch", url: "https://w7.pngwing.com/pngs/281/686/png-transparent-smartwatch-bracelet-wristband-smart-watch-gadget-electronics-bracelet-thumbnail.png", price: 4999, category: "Accessories", raitng: 4.2, instock: true },
    { id: 3, title: "Running Shoes", url: "https://w7.pngwing.com/pngs/480/849/png-transparent-unpaired-blue-and-orange-nike-running-shoe-nike-free-air-force-shoe-sneakers-nike-shoes-background-blue-fashion-outdoor-shoe-thumbnail.png", price: 3999, category: "Footwear", raitng: 4.7, instock: false },
    { id: 4, title: "BackPack", url: "https://w7.pngwing.com/pngs/1006/718/png-transparent-handbag-backpack-satchel-pure-black-backpack-schoolbag-png-material-luggage-bags-black-hair-thumbnail.png", price: 1999, category: "Bags", raitng: 4.1, instock: true },
    { id: 5, title: "Sun Glasses", url: "https://w7.pngwing.com/pngs/610/798/png-transparent-gold-framed-ray-band-aviator-sunglasses-ray-ban-wayfarer-aviator-sunglasses-mirrored-sunglasses-aviator-sunglass-blue-fashion-glasses-thumbnail.png", price: 2499, category: "Fashion", raitng: 4.2, instock: true }
];
// style={{ display: "flex", gap: "15px", flexWrap: "wrap" ,borderRadius: 20 }}
let h1 = <>
    <div>
        {imageurl.map((img) => (
            <div>
                <img src={img.url} alt={img.title} />
                 <h3 style={{color: "orangered"}}><i><b>{img.title}</b></i></h3>
                <ul>
                    <li style={{color: "cadetblue"}}><b>Price:</b> ₹{img.price}</li>
                    <li style={{color: "darkblue"}}><b>Category:</b> {img.category}</li>
                    <li style={{color: "orange"}}><b>Rating:</b> ⭐ {img.raitng}</li>
                    <li>{img.instock ? <span style={{color: "green"}}>Available</span> : <span style={{color: "red"}}>OutOfStock</span>}</li>
                </ul>
            </div>
        ))}
    </div>
</> */

let root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h1);
