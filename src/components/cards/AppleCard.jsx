import "./cardStyles.css";

export default function AppleCard ({h3text, litextOne, litextTwo, litextThree, litextFour, litextFive}) {
    return (
        <section className="apple-card">
            <h3 className="kameron-font font-medium">{h3text}</h3>
            <ul>
                <li>{litextOne}</li>
                <li>{litextTwo}</li>
                <li>{litextThree}</li>
                <li>{litextFour}</li>
                <li>{litextFive}</li>

            </ul>
        </section>
)
}