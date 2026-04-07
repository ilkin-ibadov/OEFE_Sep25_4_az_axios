import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const Card = ({ user }) => {
    const [count, setCount] = useState(1)
    const [clicked, setClicked] = useState(false)


    const increment = () => {
        setCount(prevState => prevState + 1)
    }

    const decrement = () => {
        setCount(prevState => prevState !== 1 ? prevState - 1 : 1)
    }

    return (
        <div onClick={() => {
            setClicked(prevState => !prevState)
        }} className='flex sm:flex-col max-w-[550px] w-full h-[300px] sm:h-[500px] rounded-lg bg-white overflow-hidden shadow-md'>
            {/* <img className='w-[200px] sm:w-full h-[300px] sm:h-[200px] object-cover' src={plant.imageUrl} alt="" /> */}
            <div className='px-5 py-10'>
                <h2 className={`font-semibold text-black text-2xl ${clicked ? "line-through" : ''}`}>{user.name}</h2>
                {/* <p className='text-sm text-zinc-400'>BY STUDIO AND FRIENDS</p> */}

                <p className='my-5 text-zinc-500'>{user.email}</p>

                {/* <div className='flex gap-5 items-center'>
                    <div className="flex gap-3 font-semibold text-2xl">
                        <button className="size-8 bg-red-700 text-white hover:cursor-pointer" onClick={decrement}><Minus /></button>
                        <p>{count}</p>
                        <button className="size-8 bg-red-700 text-white hover:cursor-pointer" onClick={increment}><Plus /></button>
                    </div>
                    <button className='bg-green-800 text-white px-3 py-2 rounded-xl'>BUY ({plant.price * count}$)</button>
                </div> */}
            </div>
        </div>
    )
}

export default Card