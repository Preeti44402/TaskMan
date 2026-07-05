import React from 'react';
import { useState } from 'react'

export default function Taskform({addTask}) {
    const[task,setTask]=useState("");
    const[priority,setPriority] = useState("Medium");
    const[category,setCategory]=useState("General");
    
    const handlesubmit=(e)=>{
        e.preventDefault();
    addTask({text:task,priority,category,completed:false})

    //Reset state
    setTask(" ");
    setPriority("Medium")
    setCategory('General')}
  return (
    <form onSubmit={handlesubmit} className='task-form'>
    <div id='inp'>
      <input type="text" placeholder='enter your task' onChange={(e)=>setTask(e.target.value)} value={task} />
      <span><button type='submit'>Add Task</button></span>
      <h1>{task} {priority} {category}</h1>
    </div>
    <div>
        <select onChange={(e)=>setPriority(e.target.value)} value={priority}>
            <option value="high">High</option>
            <option value="medium">Mediem</option>
            <option value="low">Low</option>
        </select>
        <select onChange={(e)=>setCategory(e.target.value)} value={category}>
            <option value="general">General</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>

        </select>
    </div>
    </form>
  )
}
