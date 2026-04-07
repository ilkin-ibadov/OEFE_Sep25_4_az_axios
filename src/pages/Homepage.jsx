import Card from "../components/homepage/Card"
import { useEffect, useState } from "react"
import Loading from "../components/common/Loading"
import RefreshBtn from "../components/homepage/RefreshBtn"

const Homepage = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [refresh, setRefresh] = useState(false)

    const getUsers = async () => {
        try {
            setLoading(true)
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            if (res.ok) {
                const data = await res.json()
                setUsers(data)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getUsers()
    }, [refresh])

    return (
        <>
            <RefreshBtn setRefresh={setRefresh} />

            <div className='relative w-full min-h-screen h-fit bg-amber-50 grid sm:grid-cols-2 md:grid-cols-3 gap-5 p-5'>
                {
                    loading && <Loading />
                }

                {!users.length && !loading && <p>No items found</p>}

                {users.map(user => <Card key={user.id} user={user} />)}
            </div>
        </>
    )
}

export default Homepage