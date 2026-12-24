export default function Statistics({ title, stats, }) {

    return (
        <>
            {title && <h2>{title}</h2>}
            <ul>
                                {stats.map((item) => (
                            <li key={item.id}>
                                <span >{item.label}</span>
                                <span >{item.percentage}%</span>
                            </li>
                    ))
                }
        </ul>
            </>
    )
}