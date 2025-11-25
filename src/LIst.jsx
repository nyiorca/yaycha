export default function List({ children }) {
  return (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        margin: 0,
        borderRadius: 9,
        border: "1px solid red",
        overflow: "hidden",
      }}
    >
      {children}
    </ul>
  );
}
