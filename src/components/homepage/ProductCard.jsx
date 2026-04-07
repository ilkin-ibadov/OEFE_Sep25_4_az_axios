import { useNavigate } from "react-router"

const ProductCard = ({ item }) => {
    const navigate = useNavigate()

    return (
        <div onClick={() => {
            navigate(`/details/${item.id}`)
        }} className="w-full h-full border border-zinc-300 p-5">
            <img className="w-full h-[200px] object-contain" src={item.thumbnail} alt="" />
            <h2 className="font-semibold text-xl mt-2">{item.title}</h2>
            <p className="my-2">{item?.description?.slice(0, 90)}...</p>
            <p className="font-bold">{item.price}$</p>
        </div>
    )
}

export default ProductCard