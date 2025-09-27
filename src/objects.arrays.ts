const objectArray = () => {
    const Person = {
        name: "Agnes",
        age: 23,
        hobbies: ["Reading", "Traveling", "Cooking"],
        role: ["ML Ops", "Software developer"]
    };

    console.log(`Person Details ${Person.name} is ${Person.age} years old and enjoys ${Person.hobbies} and their role is ${Person.role}`);

    // log JSON
    console.log(JSON.stringify(Person));

    const Car = {
        brand: "Toyota",
        model: "Camry",
        year: 2020,

        // methods
        start: function () {
            console.log("Car started");
        },
        stop: function () {
            console.log("Car stopped");
        }
    };

    console.log(`\nCar Details: ${Car.brand} ${Car.model} (${Car.year})`);

//invoking funtions
    Car.start();
    Car.stop();



    //Arrays
    let colours: string[] = ["Red", "Green", "Blue"];
    let numbers: Array<number> = [1, 2, 3, 4, 5];

    //logging arrays
    console.log(`\nColours: ${colours}`);
    
    console.log(`Numbers: ${numbers}`);
    console.log(`\nLength: ${colours.length}`);

    //Array methods
    colours.push("Yellow");

    console.log(`\nColours after push: ${colours}`);

    //accessing certain index
    console.log(`First Colour: ${colours[0]}`);
    console.log(`\Last Colour: ${colours[colours.length - 1]}`);

    //removing elememt from array- shift method removes the first element
    const firstColour = colours.shift();
    console.log(`\nColours after shift: ${colours}`);
    console.log(`Removed Colour: ${firstColour}`);

    //adding- unshift method adds element to the start of the array
    colours.unshift("Purple");
    console.log(`\nColours after unshift: ${colours}`);
    console.log(`Length after unshift: ${colours.length}`);

    //removing last element- pop method
    const lastColour = colours.pop();
    console.log(`\nColours after pop: ${colours}`);
    console.log(`Removed Colour: ${lastColour}`);
    console.log(`Length after pop: ${colours.length}`);

    //slicing array- slice method - extract a portion of an array without modifying the original array.
    const slicedColours = colours.slice(1, 3);
    console.log(`\nSliced Colours (index 1 to 3): ${slicedColours}`);
    console.log(`Original Colours after slice: ${colours}`);

    //instanceof operator
    console.log(`\nIs colours an instance of Array? ${colours instanceof Array}`);   
    console.log(`Is numbers an instance of Array? ${numbers instanceof Array}`);

    //splice method- add/remove elements from an array at a specific index
    



    //Turples- fixed-length array with specific types for each element
    const RegistrationInfor: [string, number, string, boolean, string[]] = ["Agnes Kitua", 23, "pass123", true, ["reading", "traveling"]];
    console.log(`\nDetails ${RegistrationInfor[0]} is ${RegistrationInfor[1]} years old, password is ${RegistrationInfor[2]}, is registered: ${RegistrationInfor[3]}, hobbies: ${RegistrationInfor[4]}`);

    



};

// Export must be outside the function body
export default objectArray;
