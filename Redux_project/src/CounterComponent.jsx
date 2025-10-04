import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addFunc,minusFunc } from './CounterRedux/CounterAction'

const CounterComponent = () => {
    let count = useSelector((state)=>state.count)
    let dispatch = useDispatch()
  return (
    <div>
        <h3>Counter in Redux</h3>
        <h2>count is --{count}</h2>
        <button onClick={()=>dispatch(addFunc())}>Add</button>
        <button onClick={()=>dispatch(minusFunc())}>Minus</button>
    </div>
  )
}

export default CounterComponent