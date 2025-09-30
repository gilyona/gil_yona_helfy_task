const BASE_API_URL='http://localhost:4000/api';

export const getAllTasks=async()=>{
    try{
        const response=await fetch(`${BASE_API_URL}/tasks`);
        if (!response.ok){
            throw new Error('Failed to fetch tasks');
        }
        return await response.json();

    }catch (e) {
        console.error('Error fetching tasks:',e)
        throw e;
    }
}

export const createTask=async(taskData)=>{
    try{
        const requestOptions = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData),
        };

        const response=await fetch(`${BASE_API_URL}/tasks`,requestOptions);
        if (!response.ok){
            throw new Error('Failed to create task');
        }

        return await response.json();

    }catch (e) {
        console.error('Error creating task',e)
        throw e;
    }
}

export const updateTask=async(taskId,taskData)=>{
    try{
        const requestOptions = {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData),
        };

        const response=await fetch(`${BASE_API_URL}/tasks/${taskId}`,requestOptions)
        if (!response.ok){
            throw new Error('Failed to update task');
        }

        return await response.json();

    }catch (e) {
        console.error('Error updating task',e)
        throw e;
    }
}

export const deleteTask=async(taskId)=>{
    try{
        const requestOptions = {
            method: 'DELETE',
        };

        const response=await fetch(`${BASE_API_URL}/tasks/${taskId}`,requestOptions)
        if (!response.ok){
            throw new Error('Failed to delete task');
        }
        return true;

        }catch (e) {
        console.error('Error deleting task',e)
        throw e;
    }
}

export const toggleTaskCompletion=async(taskId)=>{
    try{
        const requestOptions = {
            method: 'PATCH',
        };

        const response=await fetch(`${BASE_API_URL}/tasks/${taskId}/toggle`,requestOptions);
        if (!response.ok){
            throw new Error('Failed to toggle task completion');
        }

        return await response.json();
        }catch (e) {
        console.error('Error toggling task completion',e)
        throw e;
    }
}