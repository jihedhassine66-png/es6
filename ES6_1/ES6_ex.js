const people =[
    { name: "sam", hour: 9 },
    { name: "charlotte", hour: 14 },
    { name: "leo", hour: 11 },
    { name: "amelia", hour: 18 },
    { name: "max", hour: 8 }
]
const greeting = (isformal) => (people) => {
    let greet = [];
    let greets = () => people.filter(person => (person.name.length > 3));
    for (let i=0; i < greets().length; i++) {
        if (greets()[i].name.length > 3) {
            let time = greets()[i].hour<12 ? "Good Morning" : "Good Afternoon";
            let formalgreet = isformal ? `${time}, ${greets()[i].name}` : `hey ${greets()[i].name},${time}!`;
            greet.push(formalgreet);
        }
    }
    return greet;
}
console.log(greeting(true)(people));
console.log(greeting(false)(people));