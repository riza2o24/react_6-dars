import React, { useState } from 'react'
import { FaPenSquare } from 'react-icons/fa'
import { ImBin2 } from 'react-icons/im'


 function Todo() {
    const [todos,setText] = useState([])
    const [input,setInput] = useState("")
    const [input2,setInput2] = useState("")
    const [editId, setEditId] = useState(null)

    const handleEdit = (item) => {
    setInput(item.text)
    setInput2(item.paragrf)
    setEditId(item.id)
    }

    const addTodos = () => {
    if (input.trim() && input2.trim()) {

        if (editId) {
            const updatedTodos = todos.map((item) =>
                item.id === editId
                    ? { ...item, text: input, paragrf: input2 }
                    : item
            )
            setText(updatedTodos)
            setEditId(null)
            
        } else {
            setText([
                ...todos,
                { id: Date.now(), text: input, paragrf: input2 }
            ])
        }

        setInput("")
        setInput2("")
    }
}


  return (
    <div className='container'>

        {/* 1 */}
        <div className='w-[350px] h-[auto]  bg-[#05002e]'>
            <div className='w-[100%] text-[#fff] text-[32px] font-[700] flex items-center justify-center  h-[120px] bg-[#ff1a53]'>
                <h2 className='text-[#fff] text-[32px] font-[700]'>ToDo List</h2>
            </div>
            <div className='p-[30px]'>

                {/* text */}
                <p className='text-[#ff1a53] text-[12px] font-[400]'>user:</p>

                <input type="text" value={input} onChange={ (e) => setInput(e.target.value)} placeholder='UserName' className='text-[#fff]  w-[100%] h-[25px] flex outline-none'/>

                <div className='w-[100%] h-[2px] bg-[#9c9c9c3f] mt-[2px]'></div>

                {/* paragrf */}
                <p className='text-[#ff1a53] text-[12px] mt-[20px] font-[400]'>age:</p>

                <input type="number" value={input2} onChange={ (e) => setInput2(e.target.value)}  placeholder='UserName' className='text-[#bbb]  w-[100%] h-[25px] flex outline-none' />
                
                <div className='w-[100%] h-[2px] bg-[#9c9c9c3f] mt-[2px]'></div>


                 <button onClick={addTodos} className='px-[50px] py-[10px] bg-[#ff1a53] rounded-[4px] text-[#ffffff] text-[14px] hover:bg-[#ff3d6d] font-[600] mt-[135px] ml-[160px]'>{editId ? "Update" : "Save"}</button>

            </div>

        </div>

            {/* 2 */}
        <div className='w-[350px] h-[550px] bg-[#ff1a53] '>
            <div className='w-[100%] text-[#fff] text-[32px] font-[700] flex items-center justify-center  h-[120px] bg-[#05002e] '>
                <h2 className='text-[#fff] text-[32px] font-[700]'>User</h2>                
            </div>

            <ul className='p-[40px]'>
                {
                    todos.map((item) => (
                        <li key={item.id} className=' text-[#fff] text-[18px] font-[400] flex items-center justify-between mt-[10px]' >
                             <span>{item.text}</span>
                             <p className='text-[#040042]'>{item.paragrf}</p>

                <div className='flex items-center gap-[5px]'>
                <button onClick={() => setText(todos.filter((t) => t.id !== item.id))} className='ml-[2] border-none p-[2px] rounded-lg bg-red-500 text-[#fff] '><ImBin2 className='text-[#da0000] w-[40px] h-[40px] p-[10px] rounded-[4px] bg-[#fff]'  /></button>
                    <button onClick={() => handleEdit(item)}>
                        <FaPenSquare className='text-[#fff] w-[45px] h-[45px]'/>
                    </button>
                </div>

                </li> ))
                
                
                }
            </ul>
        </div>

    </div>
  )
}

export default Todo