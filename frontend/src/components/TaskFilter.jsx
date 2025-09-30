import React from 'react'

function TaskFilter({ currentFilter, onFilterChange, taskCount }) {
    return (
        <div className="task-filter">
            <h3>Filter Tasks</h3>
            <div className="filter-buttons">
                <button
                    className={currentFilter === 'all' ? 'active' : ''}
                    onClick={() => onFilterChange('all')}
                >
                    All ({taskCount.all})
                </button>

                <button
                    className={currentFilter === 'completed' ? 'active' : ''}
                    onClick={() => onFilterChange('completed')}
                >
                    Completed ({taskCount.completed})
                </button>

                <button
                    className={currentFilter === 'pending' ? 'active' : ''}
                    onClick={() => onFilterChange('pending')}
                >
                    Pending ({taskCount.pending})
                </button>
            </div>
        </div>
    );
}

export default TaskFilter;