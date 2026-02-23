import React,{useState} from 'react'

const Submit = () => {
    const [text,setText]= useState('')
    const submit =(e)=>{
        setText(e.target.value)
    }

  return (
    <div>
         <h1>Вы ввели {text.length} символов</h1>
        <input type="text" placeholder='Введите текст' value={text} onChange={submit}/>
       
    </div>
  )
}

export default Submit