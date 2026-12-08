import "./btnStyles.css"

export default function SecondaryButton ({BtnText, href, type}) {
    if (type === "submit") {
      return (
      <button type={type} className="secondary-btn font-medium">
        <h3>{BtnText}</h3>
      </button>
    );  
    }
    return (
        <a href={href} className="secondary-btn font-medium">
            <h3>{BtnText}</h3>
</a>
)
}