import React, {useEffect, useState} from 'react'
import TaskItem from "./TaskItem.jsx";

const TaskList = ({tasks,onEditTask,onDeleteTask,onToggleCompletion,isLoading}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAuto, setIsAuto] = useState(true);


    const nextSlide=()=>{
        setCurrentIndex((prevIndex) => (prevIndex + 1) % tasks.length);
    }
    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + tasks.length) % tasks.length);
    };

    useEffect(() => {
        if (isAuto && tasks.length > 1){
            const interval=setInterval(nextSlide,3000);
            return ()=>clearInterval(interval);
        }
    }, [isAuto,currentIndex,tasks.length]);

    if(tasks.length===0){
        return <div className="empty">No tasks yet,you can always create one :)</div>
    }

    const visibleCount = Math.min(3, tasks.length);
    const visibleTasks = [];
    for (let i = 0; i < visibleCount; i++) {
        visibleTasks.push(tasks[(currentIndex + i) % tasks.length]);
    }

  return (
    <div className="task-carousel"
    onMouseEnter={()=>setIsAuto(false)}
    onMouseLeave={()=>setIsAuto(true)}>
        <div className="carousel-header">
            <h2>
                Tasks ({tasks.length})
            </h2>
            <button
                className="auto-toggle"
                onClick={()=>setIsAuto(prev=>!prev)}
            >
                {isAuto ? 'Pause' : 'Play'}
            </button>
        </div>

            <div className="carousel-container">
                {tasks.length>1 &&(
                    <button
                        onClick={prevSlide}
                        className="carousel-btn prev"
                        disabled={isLoading}
                    >
                        Prev
                    </button>
                )}

                <div className="carousel-track" >
                    {visibleTasks.map(task=>(
                        <TaskItem
                            key={task.id}
                            task={task}
                            onEditTask={onEditTask}
                            onDeleteTask={onDeleteTask}
                            onToggleCompletion={onToggleCompletion}
                            isLoading={isLoading}
                        />
                    ))}
                </div>
                {tasks.length>1 &&(
                    <button
                        onClick={nextSlide}
                        className="carousel-btn next"
                        disabled={isLoading}
                    >
                        Next
                    </button>
                )}
            </div>

            <div className="carousel-indicators">
                {tasks.map((_, index) => (
                    <span
                        key={index}
                        className={`indicator ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => setCurrentIndex(index)}
                    />
                ))}
            </div>
        </div>
  );
}

export default TaskList;