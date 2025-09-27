// Define interfaces outside the function
interface Person {
    name: string;
    age: number;
    address?: string; // optional property
    greet(): void;    // method
}

interface Employee extends Person {
    employeeId: number;
    position: string;
}

const myInterface = () => {
    const employee: Employee = {
        name: "Agnes Kitua",
        age: 30,
        employeeId: 12345,
        position: "Software Engineer",
        greet() {
            console.log(`Hello, my name is ${this.name} and I work as a ${this.position}.`);
        }
    };

    employee.greet();
    console.log(`\nEmployee Details: ${JSON.stringify(employee)}`);
}


    



export default myInterface;