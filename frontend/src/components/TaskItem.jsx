import React from 'react'

const TaskItem = ({task, onEditTask, onDeleteTask, onToggleCompletion, isLoading}) => {
    const priorityColorClass = {
        low: 'priority-low',
        medium: 'priority-medium',
        high: 'priority-high',
    }

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''} ${priorityColorClass[task.priority]}`}>
            <div className="task-header">
                <h3>{task.title}</h3>
                <span className={`priority-badge ${priorityColorClass[task.priority]}`}>
                  {task.priority}
               </span>
            </div>

            <p>{task.description}</p>
            <div className="task-footer">
                <div className="task-meta">
                    <span className="task-date">
                        Created: {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                    <span className={`task-status ${task.completed ? 'completed' : 'pending'}`}>
                        {task.completed ? 'Completed' : 'Pending'}
                    </span>
                </div>

                <div className="task-actions">
                    <button
                        onClick={()=>onToggleCompletion(task.id)}
                        disabled={isLoading}
                        className="btn-toggle"
                    >
                        {task.completed ? 'Mark as Pending' : 'Mark as Completed'}
                    </button>

                    <button
                        onClick={()=>onEditTask(task)}
                        disabled={isLoading}
                        className="btn-edit"
                    >
                        Edit
                    </button>

                    <button
                        onClick={()=>onDeleteTask(task.id)}
                        disabled={isLoading}
                        className="btn-delete"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskItem;