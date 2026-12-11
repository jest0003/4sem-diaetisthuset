import "./cardStyles.css";

export default function AppleCard({
  h3text,
  litextOne,
  litextTwo,
  litextThree,
  litextFour,
  litextFive,
  boldBeforeColon = false,
}) {
  const listItems = [
    litextOne,
    litextTwo,
    litextThree,
    litextFour,
    litextFive,
  ].filter((item) => item && item.trim() !== "");

  return (
    <section className="apple-card">
      <h3 className="kameron-font font-medium">{h3text}</h3>

      <ul>
        {listItems.map((item, index) => {
          const colonIndex = item.indexOf(":");

          return (
            <li key={index}>
              {boldBeforeColon && colonIndex !== -1 ? (
                <>
                  <strong>{item.slice(0, colonIndex + 1)}</strong>
                  {item.slice(colonIndex + 1)}
                </>
              ) : (
                item
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}