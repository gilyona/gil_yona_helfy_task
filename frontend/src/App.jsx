import React, {useEffect, useState} from 'react'
import './styles/App.css'
import {createTask, deleteTask, getAllTasks, toggleTaskCompletion, updateTask} from "./services/api.js";
import TaskForm from "./components/TaskForm.jsx";
import TaskFilter from "./components/TaskFilter.jsx";
import TaskList from "./components/TaskList.jsx";

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editTask, setEditTask] = useState(null);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const allTasks = await getAllTasks();
            setTasks(allTasks);
            setError(null);
        } catch (e) {
            setError('Failed to load tasks');
            console.error('Error fetching tasks:', e);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (taskData) => {
        try {
            setActionLoading(true);
            const newTask = await createTask(taskData);
            setTasks([...tasks, newTask]);
            setError(null);
        } catch (e) {
            setError('Failed to create task');
            console.error('Error creating task:', e);
        } finally {
            setActionLoading(false);
        }
    }

    const handleUpdateTask = async (taskId, taskData) => {
        try {
            setActionLoading(true);
            const updatedTask = await updateTask(taskId, taskData);
            const updatedTasks = tasks.map(task => task.id === taskId ? updatedTask : task);
            setTasks(updatedTasks);
            setEditTask(null);
            setError(null);
        } catch (e) {
            setError('Failed to update task');
            console.error('Error updating task:', e);
        } finally {
            setActionLoading(false);
        }
    }

    const handleDeleteTask = async (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                setActionLoading(true);
                await deleteTask(taskId);
                const updatedTasks = tasks.filter(task => task.id !== taskId);
                setTasks(updatedTasks);
                setError(null);
            } catch (e) {
                setError('Failed to delete task');
                console.error('Error deleting task:', e);
            } finally {
                setActionLoading(false);
            }
        }
    }

    const handleToggleCompletion = async (taskId) => {
        try {
            setActionLoading(true);
            const updatedTask = await toggleTaskCompletion(taskId);
            const updatedTasks = tasks.map(task => task.id === taskId ? updatedTask : task);
            setTasks(updatedTasks);
            setError(null);
        } catch (e) {
            setError('Failed to toggle task');
            console.error('Error toggling task:', e);
        } finally {
            setActionLoading(false);
        }
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    return (
        <div className="app">
            <header className="app-header">
                <h1>Task Manager</h1>
            </header>

            <main className="app-main">
                {error && <div className="errorMessage">{error}</div>}

                <TaskForm
                    onSubmit={editTask ? handleUpdateTask : handleCreateTask}
                    editTask={editTask}
                    onCancelEdit={() => setEditTask(null)}
                    isLoading={actionLoading}
                />

                <TaskFilter
                    currentFilter={filter}
                    onFilterChange={setFilter}
                    taskCount={{
                        all: tasks.length,
                        completed: tasks.filter(task => task.completed).length,
                        pending: tasks.filter(task => !task.completed).length,
                    }}
                />

                {loading? (
                    <div className="loading">Loading...</div>
                ):(
                    <TaskList
                        tasks={filteredTasks}
                        onEditTask={setEditTask}
                        onDeleteTask={handleDeleteTask}
                        onToggleCompletion={handleToggleCompletion}
                        isLoading={actionLoading}
                    />
                )}
            </main>

        </div>
    )
}

export default App
