const { clear } = require("node:console");
const fs = require("node:fs");

const args = process.argv;
const myArgs = args.slice(2);

let taskName = myArgs[1];

let taskStatus = ["todo", "in-progress", "done"];

let taskNo = 1;

if (myArgs[0] == "add") {
  addTask(taskName);
}

if (myArgs[0] == "update") {
  updateTask();
}

if (myArgs[0] == "delete") {
  deleteTask();
}

if (myArgs[0] == "mark-in-progress") {
  markTask1();
}

if (myArgs[0] === "mark-done") {
  markTask2();
}

if (myArgs[0] === "list") {
  if (!myArgs[1]) {
    return listTasks();
  }

  if (myArgs[1] === "done") {
    return listDone();
  }

  if (myArgs[1] === "todo") {
    return listTodo();
  }

  if (myArgs[1] === "in-progress") {
    return listProgress();
  }
}

function addTask(taskName) {
  let dataJson = fs.readFileSync("tasks.json", "utf-8");

  let dataArray = JSON.parse(dataJson);

  const currentTime = new Date();

  const numberOfElements = Object.keys(dataArray).length;

  if (numberOfElements == 0) {
    dataArray["1"] = {};

    dataArray["1"]["name"] = taskName;
    dataArray["1"]["createdAt"] = currentTime;
    dataArray["1"]["updatedAt"] = currentTime;
    dataArray["1"]["status"] = taskStatus[0];
  } else {
    let taskNumber = numberOfElements + 1;
    dataArray[parseInt(taskNumber)] = {};

    dataArray[parseInt(taskNumber)]["name"] = taskName;
    dataArray[parseInt(taskNumber)]["createdAt"] = currentTime;
    dataArray[parseInt(taskNumber)]["updatedAt"] = currentTime;
    dataArray[parseInt(taskNumber)]["status"] = taskStatus[0];
  }

  let finalData = JSON.stringify(dataArray, null, 2);

  fs.writeFileSync("tasks.json", finalData, "utf-8");
}

function updateTask() {
  let dataJson = fs.readFileSync("tasks.json", "utf-8");

  const currentTime = new Date();

  let dataArray = JSON.parse(dataJson);

  dataArray[[myArgs[1]]].name = myArgs[2];
  dataArray[[myArgs[1]]].updatedAt = currentTime;

  let finalData = JSON.stringify(dataArray, null, 2);

  fs.writeFileSync("tasks.json", finalData, "utf-8");
}

function deleteTask() {
  let dataJson = fs.readFileSync("tasks.json", "utf-8");

  let dataArray = JSON.parse(dataJson);
  delete dataArray[myArgs[1]];

  let finalData = JSON.stringify(dataArray, null, 2);

  fs.writeFileSync("tasks.json", finalData, "utf-8");
}

// task-cli mark-in-progress 1
// task-cli mark-done 1

function markTask1() {
  let dataJson = fs.readFileSync("tasks.json", "utf-8");

  let dataArray = JSON.parse(dataJson);

  let taskNo = myArgs[1];

  dataArray[[taskNo]].status = taskStatus[1];

  let finalData = JSON.stringify(dataArray, null, 2);

  fs.writeFileSync("tasks.json", finalData, "utf-8");
}

function markTask2() {
  let dataJson = fs.readFileSync("tasks.json", "utf-8");

  let dataArray = JSON.parse(dataJson);

  let taskNo = myArgs[1];

  dataArray[[taskNo]].status = taskStatus[2];

  let finalData = JSON.stringify(dataArray, null, 2);

  fs.writeFileSync("tasks.json", finalData, "utf-8");
}

function listTasks() {
  let dataJson = fs.readFileSync("tasks.json", "utf-8");

  let dataArray = JSON.parse(dataJson);

  console.log(dataArray);
}

function filterByStatus(status) {
  const dataJson = fs.readFileSync("tasks.json", "utf-8");
  const data = JSON.parse(dataJson);

  const result = Object.entries(data)
    .filter(([key, value]) => value.status === status)
    .reduce((obj, [key, value]) => {
      obj[key] = value;
      return obj;
    }, {});

  return result;
}

function listDone() {
  console.log(filterByStatus("done"));
}

function listTodo() {
  console.log(filterByStatus("todo"));
}

function listProgress() {
  console.log(filterByStatus("in-progress"));
}
