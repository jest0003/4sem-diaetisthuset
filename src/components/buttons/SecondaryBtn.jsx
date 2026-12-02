import "./btnStyles.css"

export default function SecondaryButton ({BtnText, href}) {
    return (
        <a href={href} className="secondary-btn font-medium">
            <h3>{BtnText}</h3>
</a>
)
}