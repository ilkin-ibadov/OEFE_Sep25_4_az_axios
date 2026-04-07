const CommentCard = ({ item }) => {
    return (
        <div className="w-full h-full border border-zinc-300 p-5">
            <h2 className="mb-2 font-semibold text-xl">{item?.user?.fullName}</h2>
            <p>{item.body}</p>
        </div>
    )
}

export default CommentCard