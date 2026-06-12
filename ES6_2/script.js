const users = [
    { name : "alice" , age: 22, active: true },
    { name : "bob" , age: 17, active: false },
    { name : "charlie" , age: 30, active: true },
    { name : "Diana" , age: 15, active: false },
    { name : "Ethan" , age: 25, active: true }
]
let names = users.map(user => user.name);
console.log(names);
users.forEach(user => console.log(`name: ${user.name}, age: ${user.age}`));
let activeUsers = users.filter(user => user.active === true);
console.log(activeUsers);
let nonadultUsers = users.find(user => user.age < 18);
console.log("premier mineur :", nonadultUsers);
let moyageusers = users.reduce((total, user) => total + user.age, 0) / users.length;
console.log("moyageusers:", moyageusers);