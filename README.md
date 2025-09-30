# Task Manager Application

A full-stack management built with react and express.js

## Features :

- CRUD operations
- Task prioritization (low,medium,high)
- Endless carousel display for tasks
- Auto play carousel with manual controls
- responsive design

## Prerequisites :
 - Node.js 
 - npm

## Setup :

### Backend setup :

1. Navigate to backend folder
2. npm i (or npm install)
3. nodemon server.js (using nodemon it will refresh the server every change so you won't have to restart it)

The backend will run on : http://localhost:4000

### Frontend setup:

1. Navigate to frontend folder
2. npm i (or npm install)
3. npm run dev

The frontend will run on : http://localhost:5173 (or the port that will be shown in your terminal, depending on if port 5173 is already in use)

## API Documentation :

#### Base URL  : http://localhost:4000/api

### Endpoints :

#### Get all tasks :
 
- GET /tasks
- Returns : Array of all tasks

#### Create a task :
 
- POST /tasks
- Body : {
  "title": "string",
  "description": "string",
  "priority": "low" | "medium" | "high"
  }
- Returns : Created task

#### Update a task :
 
- PUT /tasks/:id
- Body : {
  "title": "string",
  "description": "string",
  "priority": "low" | "medium" | "high",
  "completed": boolean
  }
- Returns: Updated task

#### Delete a task :
 
- DELETE /tasks/:id
- Returns : 204 no content

#### Toggle task completion :

- PATCH /tasks/:id/toggle
- Returns: Updated task

#### Task model :
{
id: number,
title: string,
description: string,
completed: boolean,
createdAt: Date,
priority: 'low' | 'medium' | 'high'
}

## Design decisions :

- I've known about react slick for carousel but since the assignment said that I can't use it I had to search online.
- I came across this link : https://stackoverflow.com/questions/77701962/create-a-circular-carousel-in-react-js-without-any-library
- I used it as a reference and added a bit more :
    - I wanted to be able to see 3 tasks at the same time
    - I wanted it to be able to autoplay and use the prev/next keys
    

## Time spent on each part :

- Backend - around 45 minutes
- Services - around 15 minutes
- Fronted + CSS - around 150 minutes
- Testing - around 15 minutes
- Documentation - around 15 minutes
