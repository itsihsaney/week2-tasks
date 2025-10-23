import { useReducer } from "react";
import './counter.css'


function Reducer(state,action){
    switch(action.type){
      case 'Increase' : return {count: state.count +1}
      case 'Decrease' : if (state.count === 0){return state} return {count: state.count -1}
      case 'Reset' : return {count: 0}
      default : return state
    }
}


export default function Counter(){
  const [state,dispatch] = useReducer(Reducer,{count :0})


  return (
    <div>
      <h2> Count : {state.count}</h2>
      <button onClick={() => dispatch ({type : 'Increase'})}>+</button>
      <button onClick={() => dispatch ({type : 'Decrease'})}>-</button>
      <button onClick={() => dispatch ({type : 'Reset'})}>Reset</button>
    </div>
  )
}