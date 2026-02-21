const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const filePath = "students.json";

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify([]));
}

function getStudents() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

function saveStudents(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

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

        let students = getStudents();

        students.push({
          id: Date.now(),
          name: name,
          age: Number(age)
        });

        saveStudents(students);
        console.log("Student Added Successfully!");
        showMenu();  
      });
    });
  }

  else if (choice === "2") {
    const students = getStudents();
    console.log("\n Student List:");
    console.log(students);
    showMenu(); 
  }

  else if (choice === "3") {
    rl.question("Enter ID to update: ", (id) => {

      let students = getStudents();
      let student = students.find(s => s.id == id);

      if (student) {
        rl.question("Enter new name: ", (newName) => {
          student.name = newName;
          saveStudents(students);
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

      let students = getStudents();
      students = students.filter(s => s.id != id);

      saveStudents(students);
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
