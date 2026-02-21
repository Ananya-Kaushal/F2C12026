/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  // Use map to iterate and console.log only developers
  arr.map((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

function PrintDeveloperbyForEach() {
  // Use forEach to iterate and console.log only developers
  arr.forEach((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

function addData() {
  // Create a new employee object
  const newEmployee = { id: 4, name: "susan", age: "20", profession: "intern" };
  // Append to the array and log it
  arr.push(newEmployee);
  console.log(arr);
}

function removeAdmin() {
  // Filter out the admin and update the original array
  // Note: .filter returns a new array, so we reassign or log the result
  const filteredArr = arr.filter((employee) => employee.profession !== "admin");
  console.log(filteredArr);
}

function concatenateArray() {
  // Create a new array with 3 distinct objects
  let newArray = [
    { id: 5, name: "alice", age: "22", profession: "designer" },
    { id: 6, name: "bob", age: "25", profession: "manager" },
    { id: 7, name: "charlie", age: "23", profession: "tester" },
  ];

  // Concatenate the original arr with the newArray
  let concatenatedArray = arr.concat(newArray);
  console.log(concatenatedArray);
}