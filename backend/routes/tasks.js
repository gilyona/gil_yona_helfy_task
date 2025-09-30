import express from 'express';

const router=express.Router();
let tasks=[];
let nextId=1;

router.get('/',(req,res)=>{
    res.json(tasks);
});

router.post('/',(req,res)=>{
    const {title,description,priority}=req.body;

    if (!title || !description || !priority){
        return res.status(400).json({error:'All fields are required'});
    }

    if (!['low','medium','high'].includes(priority.toLowerCase())){
        return res.status(400).json({error:'Invalid priority, priority must be low, medium or high'});
    }

    const newTask={
        id:nextId++,
        title,
        description,
        completed:false,
        createdAt:new Date(),
        priority
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

router.put('/:id',(req,res)=>{
    const {id}=req.params;
    const {title,description,priority,completed}=req.body;
    const taskId=tasks.findIndex(task=>task.id===parseInt(id));

    if (taskId===-1){
        return res.status(404).json({error:'Task not found'});
    }

    if (priority && !['low','medium','high'].includes(priority.toLowerCase())){
        return res.status(400).json({error:'Invalid priority, priority must be low, medium or high'});
    }

    tasks[taskId]={
        ...tasks[taskId],
        title:title || tasks[taskId].title,
        description:description || tasks[taskId].description,
        priority:priority || tasks[taskId].priority,
        completed:completed!==undefined?completed:tasks[taskId].completed,
    };

    res.json(tasks[taskId]);
});

router.delete('/:id',(req,res)=>{
    const {id}=req.params;
    const taskId=tasks.findIndex(task=>task.id===parseInt(id));

    if (taskId===-1){
        return res.status(404).json({error:'Task not found'});
    }


    tasks.splice(taskId,1);
    res.status(204).send();
});

router.patch('/:id/toggle',(req,res)=>{
    const {id}=req.params;
    const taskId=tasks.findIndex(task=>task.id===parseInt(id));

    if (taskId===-1){
        return res.status(404).json({error:'Task not found'});
    }

    tasks[taskId].completed=!tasks[taskId].completed;
    res.json(tasks[taskId]);
});

export default router;