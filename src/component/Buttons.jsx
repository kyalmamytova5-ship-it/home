import React, {useState} from 'react'

const Buttons = () => {
    const [state,setState]= useState('')
    const [items, setItems]= useState([])

    const addItem =() =>{
        if (state.trim() !== ''){
            setItems([...items,
                 {id:Date.now(),text:state}]);
                 setState('')
        }
    }
    const deleteItem = (id)=>{
        setItems(items.filter(item => item.id !==id))
    }


  return (
    <div>
        <input type="text" placeholder='Введите текст' value={state} onChange={(e)=> setState(e.target.value)} />
        <button onClick={addItem}>Добавить  </button>
        <ul>
            {items.map(item =>(
                <li key={item.id}>
                    {item.text}
                    <button onClick={()=> deleteItem(item.id)}>Удалить</button>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Buttons