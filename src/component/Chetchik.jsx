import React,{useState} from 'react'

const Chetchik = () => {
  const [state, setState]= useState(0)
  return (
    <div>
        <h1>Count:{state}</h1>
        <button onClick={()=> setState(state +1)}> + </button>
        <button onClick={()=> setState(state -1)}> - </button>
    </div>
  )
}

export default Chetchik