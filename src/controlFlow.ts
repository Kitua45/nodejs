const controlStatements = (): void => {


    //if statement
    let age: number = 15;

    if (age>=18) {
        console.log("You are elible to vote.");
    } else {
        console.log("You are not elible to vote.");
    }

    //if else if statement
    let score: number = 75;
    
    if (score >= 70 && score <= 100) {
        console.log("Grade: A");
    } else if (score >= 60 && score <= 69) {
        console.log("Grade: B");
    } else if (score >= 50 && score <= 59) {
        console.log("Grade: C");
    } else if (score >= 40 && score <= 49) {
        console.log("Grade: D");
    } else if (score >= 0 && score <= 39) {
        console.log("Grade: E"); 
    } else { // below 0 and above 100
        console.log("Invalid score.");
    }

        //switch statements

        console.log("\switch statements")
        let day: number = 3;
        let dayName: string;

        switch (day) {
            case 1:
                dayName = "Monday";
                break;
                case 2:
                dayName = "Tuesday";
                break;
                case 3:
                dayName = "Wednesday";
                break;
                case 4:
                dayName = "Thursday";
                break;
                case 5:
                dayName = "Friday";
                break;
                case 6:
                dayName = "Sarturday";
                break;
                case 7:
                dayName = "Sunday";
                break;
                default:
                dayName = "Invalid day";

    }

    console.log(`Today is ${dayName}`);




    //Assignment- bundles using switch
    


    

    
}






export default controlStatements