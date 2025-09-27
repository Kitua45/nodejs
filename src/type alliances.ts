const typeAlliances = () => {

    type Person = {
        name: string;
        age: number;
        hobbies: string[];
    }

    type Employee = Person & {
        employeeId: number;
        position: string;
    }

    const employee: Employee = {
        name: "Agnes Kitua",   
        age: 30,
        hobbies: ["Reading", "Traveling"],
        employeeId: 12345,
        position: "Software Engineer"
    }

    console.log(`\nEmployee Details: ${JSON.stringify(employee)}`);






}


export default typeAlliances;






