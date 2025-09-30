import React, {useEffect, useState} from 'react'

const TaskForm = ({ onSubmit, editTask, onCancelEdit, isLoading }) => {
    const [formData, setFormData] = useState({
        title:'',
        description:'',
        priority:'low',
    });

    useEffect(() => {
        if (editTask) {
            setFormData({
                title:editTask.title,
                description:editTask.description,
                priority:editTask.priority,
            });
        }else {
            setFormData({
                title:'',
                description:'',
                priority:'low',
            });
        }
    }, [editTask]);
    
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData({
            ...formData,
            [name]:value
        });
    };
    const handleSubmit=(e)=>{
        e.preventDefault();
        if (editTask) {
            onSubmit(editTask.id, formData);
        } else {
            onSubmit(formData);
        }

        if (!editTask){
            setFormData({
                title:'',
                description:'',
                priority:'low',
            });
        }
    };


  return (
    <form className="task-form" onSubmit={handleSubmit}>
        <h2>{editTask?'Edit Task':'Create New Task'}</h2>

        <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                disabled={isLoading}
                placeholder="Enter task title"
            />
        </div>

        <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                disabled={isLoading}
                placeholder="Enter task description"
                rows="3"
            />
        </div>

        <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                required
                disabled={isLoading}
            >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            </select>
        </div>

        <div className="form-actions">
            <button type="submit" disabled={isLoading}>
                {isLoading ? 'Saving...' : editTask ? 'Update Task' : 'Create Task'}
            </button>

            {editTask && (
                <button type="button" onClick={onCancelEdit} disabled={isLoading}>
                    Cancel
                </button>
            )}
        </div>
    </form>
  );
}

export default TaskForm;