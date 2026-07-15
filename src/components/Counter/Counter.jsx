import { useState, useEffect } from 'react'
import Button from '../Button/Button.jsx'
import './Counter.css'

function Counter() {
    const[count, setCount] = useState(() => {
        const savedCount = localStorage.getItem('count')
        return savedCount !== null ? Number(savedCount) : 0
    })

    useEffect(() => {
        localStorage.setItem('count', count)
    }, [count])

    return(
        <div className='counter-container'>
            <h2>Counter: {count}</h2>
            <Button onClick={() => setCount(count + 1)} label={'+'} />
            <Button onClick={() => setCount(count - 1)} label={'-'} />
        </div>
    );
}

export default Counter