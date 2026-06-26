const fs = require('fs');
const http = require('http')
/*---------------------------------              PART: 1           ----------------------------------*/

/*
//1. Use a readable stream to read a file in chunks and log each chunk.

const FileData=fs.createReadStream("index.txt",
    {
        encoding:'utf-8'
    })

FileData.on('data',(chunk)=>{
    console.log(chunk)
})
FileData.on('end',()=>{
    console.log('File read')
})
FileData.on('error',(err)=>{
    console.log('error')
})

//2. Use readable and writable streams to copy content from one file to another.

const WriteData=fs.createWriteStream('dest.txt',{endcoding:'utf-8'})

FileData.pipe(WriteData)
console.log("-----------------------------------------------------------------------------------------")
//3. Create a pipeline that reads a file, compresses it, and writes it to another file.

const zlib=require('zlib')

const Readstream=fs.createReadStream("index.txt")
const Writestream=fs.createWriteStream("data.txt.gz")

const gzip=zlib.createGzip();

Readstream.pipe(gzip).pipe(Writestream);
*/
/*---------------------------------              PART: 2           ----------------------------------*/
const users = fs.readFileSync('users.json', 'utf-8')

const server = http.createServer((req, res) => {

    //1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)

    if (req.url == '/users' && req.method == 'POST') {
        let data = ''
        req.on('data', (chunk) => {
            data = JSON.parse(chunk)
        })
        req.on("end", () => {
            let userExists = JSON.parse(users).find(user => user.email === data.email)
            if (userExists) {
                res.end("User with this email already exists")
                return
            }
            const newUser = fs.writeFileSync("users.json", JSON.stringify([...JSON.parse(users), data]))
            res.end("user added")
            console.log("User added successfully")
        })


    }
    //2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL
    if (req.url == '/update-user' && req.method == "PUT") {
        let id = ''
        let data = ''
        req.on('data', (chunk) => {
            id = JSON.parse(chunk).id
            data = JSON.parse(chunk)
            

        })
        req.on('end', () => {
            let existedUser = JSON.parse(users).find(user => user.id == id)
            let {name, age, email} = data
            existedUser.name=name
            existedUser.age=age
            existedUser.email=email
            const updatedUser = fs.writeFileSync("users.json", JSON.stringify([...JSON.parse(users), existedUser]))
            console.log("User updated successfully")
        })
    }



    //3. Create an API that deletes a User by ID. The user id should be retrieved from the URL

  

    //4. Create an API that gets all users from the JSON file.
    if (req.url == '/users' && req.method == 'GET') {
        req.on('data', (chunk) => {
            JSON.parse(chunk)
        })
        req.on('end',()=>{
           res.end(users)
        })
    }

    //5. Create an API that gets User by ID.

    if (req.url == "/get-user-id" && req.method == "GET") {
        let id = ''
        req.on('data', (chunk) => {
            id = JSON.parse(chunk).id
        })
        req.on('end', () => {
            const userData = JSON.parse(users).find(user => user.id == id)
            console.log(userData)
            if (userData) {
                res.end(JSON.stringify(userData))
            } else {
                res.end("User not found")
            }
        })
    }

})
server.listen(3000, () => {
    console.log('the port is running in 3000')
})

/*---------------------------------              PART: 3           --------------------------------__*/

/*

1) What is the Node.js Event Loop?
ans: a mechanism that enables Node.js to perform non-blocking, asynchronous I/O operations despite being single-threaded.


2) What is Libuv and What Role Does It Play in Node.js?
ans: libuv is a C library originally written for Node.js to abstract non-blocking I/O operations.


3) How Does Node.js Handle Asynchronous Operations Under the Hood?
ans: Node.js handles asynchronous operations by using a non-blocking, event-driven architecture powered by the event loop and libuv.


4) What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
ans:
1- Call Stack: A LIFO (Last-In, First-Out) data structure managed by the V8 engine that tracks currently executing functions.
2- Event Queue: A queue that holds asynchronous callbacks after their associated operations complete.
3- Event Loop: The mechanism that continuously monitors the call stack and queues.



5) What is the Node.js Thread Pool and How to Set the Thread Pool Size?
ans: Node.js Thread Pool is a collection of worker threads managed by Libuv, the underlying C library responsible for asynchronous I/O operations in Node.js.
You can configure the thread pool size using the "UV_THREADPOOL_SIZE" environment variable


6) How Does Node.js Handle Blocking and Non-Blocking Code Execution?
ans: Node.js handles blocking and non-blocking code execution through its single-threaded event loop and asynchronous I/O model, enabling high concurrency and scalability.


*/
