//Write a function that logs the current file path and directory
const path = require("path");

function getPath() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}

getPath();





//Write a function that logs the current file path and directory
const path = require("path");

function getPath() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}

getPath();


//Write a function that takes a file path and returns its file name
const path = require("path");

function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));


//Write a function that builds a path from an object
const path = require("path");

function buildPath(obj) {
    return path.join(obj.dir, obj.name + obj.ext);
}

let file = {
    dir: "/folder",
    name: "app",
    ext: ".js"
};

console.log(buildPath(file));


//Write a function that returns the file extension from a given file path
const path = require("path");

function getExtension(filePath) {
    return path.extname(filePath);
}

console.log(getExtension("/docs/readme.md"));


//Write a function that parses a given path and returns its name and ext
const path = require("path");

function getFileInfo(filePath) {
    let result = path.parse(filePath);

    return {
        Name: result.name,
        Ext: result.ext
    };
}

console.log(getFileInfo("/home/app/main.js"));


//Write a function that checks whether a given path is absolute
const path = require("path");

function checkPath(filePath) {
    return path.isAbsolute(filePath);
}

console.log(checkPath("/home/user/file.txt"));


//Write a function that joins multiple segments
const path = require("path");

function joinPath() {
    return path.join("src", "components", "App.js");
}

console.log(joinPath());


//Write a function that resolves a relative path to an absolute one
const path = require("path");

function resolvePath(filePath) {
    return path.resolve(filePath);
}

console.log(resolvePath("./index.js"));


//Write a function that joins two paths
const path = require("path");

function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));


//Write a function that deletes a file asynchronously
function deleteFile(p) {
    fs.unlink(p, (err) => {
        if (err) {
            console.log(err.message);
        } else {
            console.log(`${path.basename(p)} is deleted.`);
        }
    });
}

deleteFile("./notes.txt");

// deleteFile("./test.txt");


//Write a function that creates a folder synchronously
const fs = require("fs");

function createFolder() {
    fs.mkdirSync("./myFolder", { recursive: true });
    console.log("Success");
}

createFolder();


//Create an event emitter that listens for a "start" event and logs a welcome message
const EventEmitter = require("events");

const myEvent = new EventEmitter();

myEvent.on("start", () => {
    console.log("Welcome event triggered!");
});

myEvent.emit("start");


//Emit a custom "login" event with a username parameter
const EventEmitter = require("events");

const loginEvent = new EventEmitter();

loginEvent.on("login", (name) => {
    console.log("User logged in: " + name);
});

loginEvent.emit("login", "Ahmed");


//Read a file synchronously and log its contents
const fs = require("fs");

function readFile(filePath) {
    let data = fs.readFileSync(filePath, "utf8");
    console.log(data);
}

readFile("./notes.txt");


//Write asynchronously to a file
const fs = require("fs");

function writeFile(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.log(err.message);
        } else {
            console.log("File saved successfully");
        }
    });
}

writeFile("./async.txt", "Async save");


//Check if a directory exists
const fs = require("fs");

function checkExists(filePath) {
    return fs.existsSync(filePath);
}

console.log(checkExists("./notes.txt"));


//Write a function that returns the OS platform and CPU architecture
const os = require("os");

function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOSInfo());


//Use a readable stream to read a file in chunks and log each chunk
const fs = require("fs");

function readChunks(filePath) {
    const readStream = fs.createReadStream(filePath, "utf8");

    readStream.on("data", (chunk) => {
        console.log(chunk);
    });

    readStream.on("end", () => {
        console.log("Reading finished");
    });

    readStream.on("error", (err) => {
        console.log(err.message);
    });
}

readChunks("./big.txt");


//Use readable and writable streams to copy content from one file to another
const fs = require("fs");

function copyFile(source, destination) {
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(destination);

    readStream.pipe(writeStream);

    writeStream.on("finish", () => {
        console.log("File copied using streams");
    });

    readStream.on("error", (err) => {
        console.log(err.message);
    });

    writeStream.on("error", (err) => {
        console.log(err.message);
    });
}

copyFile("./source.txt", "./dest.txt");


//Create a pipeline that reads a file, compresses it, and writes it to another file
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

function compressFile(source, destination) {
    const readStream = fs.createReadStream(source);
    const gzip = zlib.createGzip();
    const writeStream = fs.createWriteStream(destination);

    pipeline(readStream, gzip, writeStream, (err) => {
        if (err) {
            console.log(err.message);
        } else {
            console.log("File compressed successfully");
        }
    });
}

compressFile("./data.txt", "./data.txt.gz");

