import React, {useState} from 'react'

const Input = () => {
    const [value, setValue]= useState('')
    const input=(e)=> {
        setValue(e.target.value);
    }
    
  return (
    <div>
        <h2>Текущее значение:{value} </h2>
        <input type="text" value={value} onChange={input}/>
        
    </div>
  )
}

export default Input