// Task - 7: 
// Task 1: Order System (setTimeout)
// 👉 Simulate a food order system

console.log("Order placed");

setTimeout(() => {
    console.log("Preparing food");
}, 2000);
setTimeout(() => {
    console.log("Food ready");
}, 4000);
setTimeout(() => {
    console.log("Delivered");
}, 5000);


//Task 2: Digital Clock (setInterval)
// 👉 Build a live clock

let count = 0;
const clock = setInterval(() => {
    const time = new Date().toLocaleTimeString();
    console.log(time);
    count++;

    if (count === 10) {
        clearInterval(clock);
        console.log("Clock stopped");
    }
}, 1000);

//Task 3: Callback Hell Simulation

function loginUser(callback) {
    setTimeout(() => {
        console.log("User Logged In");
        callback();
    }, 2000);
}
function getUserData(callback) {
    setTimeout(() => {
        console.log("User Data Fetched");
        callback();
    }, 2000);
}
function getUserPosts(callback) {
    setTimeout(() => {
        console.log("User Posts Fetched");
    }, 2000);
}
loginUser(() => {
    getUserData(() => {
        getUserPosts();
    });
});

//  Task 4: Fake API Promise
// 👉 Create your own Promise function

function getProducts() {
    return new Promise((resolve, reject) => {
        let success = true; 
        setTimeout(() => {
            if (success) {
                resolve(["Mobile", "Laptop", "Smartwatch"]);
            } else {
                reject("API Failed");
            }
        }, 2000);
    });
}
getProducts()
.then((data) => {

    console.log("Products:", data);
})
 .catch((error) => {
        console.log("Error:", error);
})
    .finally(() => {
        console.log("API call finished");
    });