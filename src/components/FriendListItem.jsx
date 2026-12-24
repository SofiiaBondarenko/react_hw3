export default function FriendListItem({ avatar, name, isOnline}) {
    return (
            <li>
                <span> {isOnline ? "Online": "Ofline"}</span>
                <img src={avatar} alt={name} />
                <p>{name}</p>
            </li>
    )
}