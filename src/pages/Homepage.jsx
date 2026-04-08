import { useState, useEffect } from 'react'
import ProductCard from '../components/homepage/ProductCard'
import UserCard from '../components/homepage/UserCard'
import CommentCard from '../components/homepage/CommentCard'
import Navbar from "../components/common/Navbar"
import { useTranslation } from 'react-i18next'

const Homepage = () => {
    const { t } = useTranslation()
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState("products")
    const [items, setItems] = useState([])

    const fetchItems = async () => {
        try {
            const res = await fetch(`https://dummyjson.com/${activeTab}`)
            const data = await res.json()
            console.log(data)
            setItems(data[activeTab])
        } catch (error) {
            console.error(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchItems()
    }, [activeTab])

    return (
        <div className='w-full h-full'>
            <Navbar />
            <h1>{t("aboutTitle")}</h1>
            <div className='flex items-center p-5'>
                <button className={`border-b-4 text-lg p-3 ${activeTab === "products" ? "border-green-700 text-green-700" : "border-white"}`} onClick={() => {
                    setActiveTab('products')
                }}>Products</button>
                <button className={`border-b-4 text-lg p-3 ${activeTab === "users" ? "border-green-700 text-green-700" : "border-white"}`} onClick={() => {
                    setActiveTab('users')
                }}>Users</button>
                <button className={`border-b-4 text-lg p-3 ${activeTab === "comments" ? "border-green-700 text-green-700" : "border-white"}`} onClick={() => {
                    setActiveTab('comments')
                }}>Comments</button>
            </div>

            {!loading && <div className='grid grid-cols-3 gap-5 p-5'>
                {items.map(item => activeTab === 'products' ? <ProductCard item={item} /> : activeTab === 'users' ? <UserCard item={item} /> : <CommentCard item={item} />)}
            </div>}
        </div>
    )
}

export default Homepage