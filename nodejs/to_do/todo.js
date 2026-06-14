const fs = require("fs"); // it imports node.js built in file system module
const filePath = "./tasks.json"; // it stores path of our current file

const loadTask = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath)// it reads file synchronously
        const dataJSON = dataBuffer.toString();// converts buffer to readable form
        return JSON.parse(dataJSON) // converts JSON to array form
    } catch (error) {
        return [];
    }
}

const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks) // convert array into JSON text
    fs.writeFileSync(filePath,dataJSON)// it stores JSON text of dataJSON to the file
}


const addTask = (task) => {
    const tasks = loadTask();
    tasks.push({task});
    saveTasks(tasks)
    console.log("Task Added", task)
}
const listTask = () => {
    const tasks = loadTask();
    tasks.forEach((task, index) => console.log(`${index + 1} - ${task.task}`));
};
const remove = (index) => {
    const tasks = loadTask();

    if (index < 1 || index > tasks.length) {
        console.log("Invalid task number ");
        return;
    }
    // const updateTask = tasks.splice(index - 1, 1);
    // it returns the removed elements
    const updateTask = tasks.filter((task, idx) => idx !== index - 1);
    //  // filter creates new array excluding selected array
    // idx is a index of task & index is we passing index number 
    saveTasks(updateTask);
    console.log("Task removed ")
    return;
}
const removeAllTask = (index) => {
    
    saveTasks([]);
    console.log("All task removed ")
    return;
    
}



const command = process.argv[2]; // argv[0] = path of node 
const argument = process.argv[3];// argv[1] = path of a file we want execute
// argv[onwords]= arguments or processes we want to execute

if (command === "add") {
    addTask(argument);
} else if (command === "list") {
    listTask();
} else if (command === "remove") {
    remove(parseInt(argument));
} else if (command === "removeall") {
    removeAllTask();
}
else {
    console.log("command not found")
}