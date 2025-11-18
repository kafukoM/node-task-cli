# Task CLI

A simple command-line tool for creating, updating, deleting, and listing tasks stored in a JSON file.

## Usage

Run commands using:

```
node index.js <command> <options>
```

## Add a new task

```
node index.js add "Buy groceries"
```

**Output:**

```
Task added successfully (ID: 1)
```

## Update a task

```
node index.js update 1 "Buy groceries and cook dinner"
```

## Delete a task

```
node index.js delete 1
```

## Mark a task as in-progress

```
node index.js mark-in-progress 1
```

## Mark a task as done

```
node index.js mark-done 1
```

## List all tasks

```
node index.js list
```

## List tasks by status

```
node index.js list done
node index.js list todo
node index.js list in-progress
```
