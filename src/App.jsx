import React, { useState } from 'react'
import { X } from 'lucide-react';
const App = () => {

  const [title,setTitle] = useState('')
  const [detail,setDetails] = useState('')

  const [task,setTask] = useState([])

const submitHandler = (e) => {
  e.preventDefault()

  const copyTask = [...task];
 
  copyTask.push({title,detail})
  
setTask(copyTask)



  setTitle('')
  setDetails('')

}

const deleteNote = (idx) => {
  const copyTask = [...task]
  copyTask.splice(idx,1)

  setTask(copyTask)
}
 


  return (
    <div className='h-screen lg:flex bg-black text-white p-10'>
      

      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 p-10 gap-4 flex-col items-start 
     '>

      <h1 className='text-4xl font-bold'>Add Notes </h1>

{/* pehla input */}
       <input 
        type='text' 
        placeholder='Enter Notes Heading'
        className='px-5 font-medium py-2 w-full border-2 outline-none rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)

        }}
        />

{/* Dusra input */}
       <textarea 
       type='text'
       placeholder='Write Details Here' 
       className='border-2 px-5 py-2 w-full font-medium h-32 flex items-start  outline-none rounded'
       value={detail}
       onChange={(e)=>{
        setDetails(e.target.value)
       }}
       />

       <button 
       className='bg-white active:scale-95 text-black w-full px-5 py-2 outline-none rounded'

       >
        Add Notes
        </button>
      
                   
      </form>
      
            <div className=' lg:w-1/2 lg:border-l-2 p-10'>
       <h1 className='text-3xl font-bold'>Recent Notes </h1>
      <div className='flex  flex-wrap items-start justify-start gap-5 mt-5 h-[90] overflow-auto'>
     {task.map(function(elem,idx){
return <div key={idx} className="flex justify-between flex-col items-start relative h-54  bg-cover w-50 rounded-2xl text-black px-8 py-5 pt-9 pb-5 bg-[url('https://thumbs.dreamstime.com/b/yellow-notepad-13140277.jpg')]">
<div>
  <h3 className='leading-tight  text-xl font-bold'>{elem.title}</h3>
  <p className='mt-2 leading-tight font-medium text-gray-500'>{elem.detail}</p>
  </div>
  <button onClick={()=>{
     deleteNote(idx)
  }} className='w-full cursor-pointer active:scale-95  text-xl font-bold rounded bg-red-600 text-white'>Delete</button>
</div>
      })}
      


</div>
</div>
    </div>
  )
}

export default App
