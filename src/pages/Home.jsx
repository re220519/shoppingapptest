import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import { increment ,decrement} from '../redux/CounterSlice';
function Home() {
    const count=useSelector((state)=>state.counter.value);
     const dispatch=useDispatch();
  return (
   <div>
     <div style={{padding:"30px"}}>
        <h2>Redux Counter </h2>
        <h3>{count}</h3>
        <button onClick={()=>dispatch(increment())}>+</button>
        <button onClick={()=>dispatch(decrement())} 
        style={{marginLeft:"10px"}}>-</button>
      </div>
   </div>
  )
}

export default Home