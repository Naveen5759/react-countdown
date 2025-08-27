export default function MyButton({ label, clickHandler, style }) {
  return (
    <button
      style={{
        ...style,
        padding: "10px 20px",
        width: "100px",
        outline: "none",
        border: "none",
        borderRadius: "4px",
      }}
      onClick={() => clickHandler()}
    >
      {label}
    </button>
  );
}
