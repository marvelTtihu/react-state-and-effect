import { useState, useEffect } from 'react'

function WindowRize() {
    const[windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    })

    useEffect(() => {
        const handleRezise = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }
        
        window.addEventListener('resize', handleRezise)
    }, [])

    useEffect(() => {
        document.title = `Size: ${windowSize.width} | ${windowSize.height}`
    }, [windowSize.width, windowSize.height])
    
    return(
        <div> Width: {windowSize.width}px | Height: {windowSize.height}px </div>
    );
}

export default WindowRize;