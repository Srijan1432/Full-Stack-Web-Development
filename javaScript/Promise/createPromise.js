const p1 = new Promise((resolve, reject) => {
    reject("hello");
})

p1.then((response) => {
    console.log(response);
}).catch((error) => {
    console.log(error);
})

const sri = new Promise((response, reject) => {
    response("hello");
    reject("bye");
})

sri.then((response) => {
    console.log(response);
})
.catch((error) => {
    console.log(error);
})
