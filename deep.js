let obj1 = {
  name: "Madhu",
  address: {
    city: "Chennai"
  }
};

let obj2 = JSON.parse(JSON.stringify(obj1)); 

obj2.address.city = "Mumbai";

console.log(obj1.address.city);
console.log(obj2.address.city);