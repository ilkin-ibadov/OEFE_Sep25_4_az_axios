const UserCard = ({ item }) => {
    return (
        <div className="w-full h-full border border-zinc-300 p-5">
            {/* <img className="w-full h-[200px] object-contain" src={item.thumbnail} alt="" /> */}
            <h2 className="mb-2 font-semibold text-xl">{item.firstName} {item.lastName}</h2>
            <p>{item.email}</p>
        </div>
    )
}

export default UserCard