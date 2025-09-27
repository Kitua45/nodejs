const myFunctions = () => {

    function add(a: number, b: number): number {
        return a + b;
    }
    //invoke function
    const sum = add(5, 10);
    console.log(`\nSum: ${sum}`);

    const subtract = (a: number, b: number): number => {
        return a - b;
    }
    //invoke function
    console.log(`\nDifference: ${subtract(10, 5)}`);

    const divide = (a: number, b: number): number => {
        return b === 0 ? NaN : a / b;
    }
    //invoke function
    console.log(`\nQuotient: ${divide(20, 5)}`);

    const email: string = "agnes.kitua@example.com";
    console.log(`\nEmail: ${email}`);
}

// Call it so the code inside runs
myFunctions();

//arrow function
const multiply = (a: number, b: number): number => {
    return a * b;
}
//invoke function
console.log(`\nProduct: ${multiply(5, 10)}`);

export default myFunctions;
