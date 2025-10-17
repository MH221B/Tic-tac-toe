export default function Square({ value, onSquareClick, highlighted }) {
  return (
    <button
      className={"square" + (highlighted ? " highlight" : "")}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}
