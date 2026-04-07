import { useState } from 'react'
import { toast } from 'react-toastify'

const Register = () => {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({ name: '', surname: '', email: '', password: '', age: '' })

    const handleUserInput = (e) => {
        setFormData(prevState => ({
            ...prevState,
            [e.target.name]: e.target.value
        }))
    }

    const validateStep = () => {
        if (!formData.name) {
            toast.error("Enter your name first!", {
                position: 'top-center',
                theme: 'colored'
            })
        } else if (!formData.surname) {
            toast.error("Enter your surname first!", {
                position: 'top-center',
                theme: 'colored'
            })
        } else if (!formData.age) {
            toast.error("Enter your age first!", {
                position: 'top-center',
                theme: 'colored'
            })
        } else {
            setStep(2)
        }
    }

    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <form className='border border-zinc-300 rounded-sm flex flex-col w-[300px] p-5 gap-3'>
                <h1 className="text-2xl font-semibold text-center">Register</h1>
                {
                    step === 1 ? <>
                        <div className='flex flex-col gap-1'>
                            <label htmlFor="name">Name</label>
                            <input required value={formData.name} onChange={handleUserInput} placeholder='Enter your name' className='border border-zinc-300 rounded-sm px-2 py-1' type="text" name="name" id="name" />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <label htmlFor="surname">Surname</label>
                            <input required value={formData.surname} onChange={handleUserInput} placeholder='Enter your surname' className='border border-zinc-300 rounded-sm px-2 py-1' type="text" name="surname" id="surname" />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <label htmlFor="age">Age</label>
                            <input required min={1} value={formData.age} onChange={handleUserInput} placeholder='Enter your age' className='border border-zinc-300 rounded-sm px-2 py-1' type="number" name="age" id="age" />
                        </div>

                        <button onClick={validateStep} className='bg-green-800 text-white py-2 rounded-sm'>Next</button>
                    </> :
                        <>
                            <div className='flex flex-col gap-1'>
                                <label htmlFor="email">Email</label>
                                <input required value={formData.email} onChange={handleUserInput} placeholder='Enter your email' className='border border-zinc-300 rounded-sm px-2 py-1' type="email" name="email" id="email" />
                            </div>

                            <div className='flex flex-col gap-1'>
                                <label htmlFor="password">Password</label>
                                <input required value={formData.password} onChange={handleUserInput} placeholder='Enter your password' className='border border-zinc-300 rounded-sm px-2 py-1' type="password" name="password" id="password" />
                            </div>

                            <button onClick={(e) => {
                                e.preventDefault()
                                console.log(formData)
                            }} className='bg-green-800 text-white py-2 rounded-sm'>Sign up</button>
                        </>
                }
                <button className='text-center hover:cursor-pointer hover:text-blue-900 text-sm text-zinc-400 font-light'>Already have an account?</button>
            </form>
        </div>
    )
}

export default Register