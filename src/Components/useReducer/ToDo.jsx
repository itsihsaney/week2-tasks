import React, { useReducer, useState } from 'react'
// import './Todo.css'

function Reducer(state,action){

    switch(action.type){
        case 'ADD-TODO' :
             return [...state , { id : Date.now(), text : action.payload , completed : false }]  
        case 'DELETE-TODO' :
             return state.filter((todo) => todo.id !== action.payload)
        case 'EDIT-TODO' :
             return state.map((todo) => 
                                 todo.id === action.payload.id ?{...todo,text:action.payload.newText} : todo) 
        default :return  state
    }
}

function ToDo() {

  const [todos, dispatch] = useReducer(Reducer ,[])
  const [input, setInput] = useState("")
  const [editId,setEditId] = useState(null)

 const handleAdd= ()=>{
    if (input.trim() !== ""){
        if (editId) {
            dispatch ({
                type : 'EDIT-TODO',
                payload : {id:editId , newText:input}
            })
            setEditId (null);
        }
        else{
            dispatch({
                type : 'ADD-TODO',payload : input
            })
        }
        setInput('')
    }
 } 
  
 const handleEdit = (todo)=> {
    setInput(todo.text)
    setEditId(todo.id)

 }

 const handleDelete = (id)=> {
    dispatch({type : 'DELETE-TODO' ,payload : id})
 }

  return (
    <div>
      <h2>To Do APP</h2>

      <input value={input} 
      onChange={(e) => setInput(e.target.value)} 
      placeholder='Enter A Task...'/>

      <button onClick={handleAdd}>{editId?'Update' : 'Add' }</button>

      <ul>
        {todos.map((todo) => (
            <li key={todo.id}>
                {todo.text}{' '}
                <button onClick={() => handleEdit(todo)}>Edit</button>{' '}
                <button onClick={() => handleDelete(todo.id)}>Delete</button>{' '}
            </li>
        ))}
      </ul>

    </div>
  )
}

export default ToDo

