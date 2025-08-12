// const fetchFriends = async () => {
//  const token = await fetch("my-api.com/me");
//  const user = await fetch(`my-api.com/profile?token=${token}`);
//  const friends = await fetch(`my-api.com/users/${user.id}/friends`);
//  return friends;
// };

// fetchFriends()
//  .then(friends => console.log(friends))
//  .catch(error => console.error(error));






// const fetchUsers = async () => {
//  const response = await fetch("https://jsonplaceholder.typicode.com/users");
//  const users = await response.json();
//  return users;
// };

// fetchUsers().then(users => console.log(users));







// const doStuff = async () => {
//  try {
//    const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     const users = await response.json();
//    console.log(users);
//  } catch (error) {
//    console.log(error.message);
//  }
// };
// doStuff();





























// const fetchUsers = async () => {
//  const baseUrl = "https://jsonplaceholder.typicode.com";
//  const firstResponse = await fetch(`${baseUrl}/users/1`);
//  const secondResponse = await fetch(`${baseUrl}/users/2`);
//  const thirdResponse = await fetch(`${baseUrl}/users/3`);

//  const firstUser = await firstResponse.json();
//  const secondUser = await secondResponse.json();
//  const thirdUser = await thirdResponse.json();

//  console.log(firstUser, secondUser, thirdUser);
// };

// fetchUsers();







// const fetchUsers = async () => {
//  const baseUrl = "https://jsonplaceholder.typicode.com";
//  const userIds = [1, 2, 3];

//  // 1. Створюємо масив промісів
//  const arrayOfPromises = userIds.map(async userId => {
//    const response = await fetch(`${baseUrl}/users/${userId}`);
//    return response.json();
//  });

//  // 2. Запускаємо усі проміси паралельно і чекаємо на їх завершення
//  const users = await Promise.all(arrayOfPromises);
//  console.log(users);
// };

// fetchUsers();




///////////////////дз

// function wait(ms) {
//   return new Promise(resolve => setTimeout(resolve, ms));
// }


// //№1

// async function showMessage() {
//   try {
//     await wait(2000);
//     console.log("Hello after 2 seconds");
//   } catch (error) {
//     console.log("Something went wrong");
//   }
// }
// showMessage();




// //№2

// async function getUser() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//     const data = await response.json();
//     console.log("User name:", data.name);
//   } catch (error) {
//     console.log("Error fetching user:", error.message);
//   }
// }
// getUser();





// //№3

// function checkName(name) {
//   return new Promise((resolve, reject) => {
//     if (name === "admin") {
//       resolve("Welcome, admin!");
//     } else {
//       reject("Access denied!");
//     }
//   });
// }

// async function login() {
//   try {
//     const result = await checkName("Anna");
//     console.log(result);
//   } catch (error) {
//     console.log("Login error:", error);
//   }
// }

// login();






// //№4

// function firstTask() {
//   return new Promise(resolve => setTimeout(() => resolve("Step 1 complete"), 1000));
// }

// function secondTask() {
//   return new Promise((resolve, reject) => setTimeout(() => reject("Step 2 failed"), 1000));
// }

// async function runTasks() {
//   try {
//     const step1 = await firstTask();
//     console.log(step1);

//     const step2 = await secondTask();
//     console.log(step2);
//   } catch (error) {
//     console.log("Error:", error);
//   }
// }

// runTasks();