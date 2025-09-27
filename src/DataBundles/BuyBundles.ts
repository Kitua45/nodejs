import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

    const DataService = () => {

        rl.question("Welcome to DataService! Please enter your name: ", (UserName: string) => {
            console.log(`Hello, ${UserName}! Here are our deals`);
            console.log("1. 250MB for $10");
            console.log("2. 1GB for $45");
            console.log("3. 3GB for $80");
            console.log("4. 5GB for $150");
            console.log("5. 10GB for $300\n");

            rl.question("Please enter the number corresponding to your choice: ", (Datachoice: string) => {
                let bundleMessage: string;
                let bundle: string = "";
                let price: number = 0;

                switch (Datachoice) {
                    case "1":
                        bundleMessage = `Congratulations ${UserName}, you have received 250MB bundle for $10.`;
                        break;
                    case "2":
                        bundleMessage = `Congratulations ${UserName}, you have received 1GB bundle for $45.`;
                        break;
                    case "3":
                            
                        bundleMessage = `Congratulations ${UserName}, you have received 3GB bundle for $80.`;
                        break;
                    case "4":
                        bundleMessage = `Congratulations ${UserName}, you have received 5GB bundle for $150.`;
                        break;
                    case "5":
                        bundleMessage = `Congratulations ${UserName}, you have received 10GB bundle for $300.`;
                        break;
                    default:
                        console.log("Invalid choice. Please select a valid option.");
                        rl.close();
                        return;
                }

                console.log(`You have selected the ${bundle} bundle for $${price}.`);
                console.log("Thank you for choosing DataService!");
                rl.close();
            });
        }); // Close the first rl.question block
    }; // Close the DataService function

// Export the DataService function
export default DataService;