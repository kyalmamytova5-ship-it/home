import React,{useState} from 'react'

const Toggle = () => {
    const [state, setState]= useState(true)
  return (
    <div>
        <button onClick={()=>setState(!state)}>
            {state ? 'Включено' : 'Выключено'}
            </button>
       

    </div>
  )
}

export default Toggle