import "./btnStyles.css"

export default function PrimaryButton ({BtnText, href}) {
    return (
        <a href={href} className="primary-btn">
            <h3>{BtnText}</h3>
</a>
)
}