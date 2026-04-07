import { useState } from "react"

const ForgotPassword = () => {
    const [email, setEmail] = useState("")

    const handleUserInput = (e) => {
        setEmail(e.target.value)
    }

    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <div className='border border-zinc-300 rounded-sm flex flex-col w-[300px] p-5 gap-3'>
                <h1 className="text-2xl font-semibold text-center">Forgot Password</h1>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="email">Email</label>
                    <input value={email} onChange={handleUserInput} placeholder='Enter your email' className='border border-zinc-300 rounded-sm px-2 py-1' type="email" name="email" id="email" />
                </div>

                <button onClick={() => {
                    console.log(email)
                }} className='bg-green-800 text-white py-2 rounded-sm'>Send recovery email</button>
            </div>
        </div>
    )
}

export default ForgotPassword