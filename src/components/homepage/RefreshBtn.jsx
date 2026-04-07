import React from 'react'

const RefreshBtn = ({ setRefresh }) => {
    return (
        <button onClick={() => {
            setRefresh(prevState => !prevState)
        }} className="bg-green-800 text-white px-3 py-2">Refresh</button>
    )
}

export default RefreshBtn