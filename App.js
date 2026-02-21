const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let students = [];

function showMenu() {
  console.log("\n===== STUDENT CRUD MENU =====");
  console.log("1. Create");
  console.log("2. Read");
  console.log("3. Update");
  console.log("4. Delete");
  console.log("5. Exit");

  rl.question("Choose option: ", handleChoice);
}

function handleChoice(choice) {

  if (choice === "1") {
    rl.question("Enter name: ", (name) => {
      rl.question("Enter age: ", (age) => {

        students.push({
          id: Date.now(),
          name: name,
          age: Number(age)
        });

        console.log("Student Added Successfully!");
        showMenu();   
      });
    });
  }
  else if (choice === "2") {
    console.log("\n Student List:");
    console.log(students);
    showMenu();  
  }

  else if (choice === "3") {
    rl.question("Enter ID to update: ", (id) => {

      let student = students.find(s => s.id == id);

      if (student) {
        rl.question("Enter new name: ", (newName) => {
          student.name = newName;
          console.log("Student Updated Successfully!");
          showMenu();
        });
      } else {
        console.log("Student Not Found!");
        showMenu();
      }
    });
  }

  else if (choice === "4") {
    rl.question("Enter ID to delete: ", (id) => {

      students = students.filter(s => s.id != id);

      console.log("Student Deleted Successfully!");
      showMenu();
    });
  }

  else if (choice === "5") {
    console.log("Exiting Program...");
    rl.close();
  }

  else {
    console.log("Invalid Option!");
    showMenu();
  }
}

showMenu();
