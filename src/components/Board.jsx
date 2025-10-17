import Square from "./Square";

export default function Board({ squares, handleClick, winner }) {
  const size = 3;
  const rows = [];

  for (let i = 0; i < size; i++) {
    const cols = [];
    for (let j = 0; j < size; j++) {
      const index = i * size + j;
      cols.push(
        <Square
          key={index}
          value={squares[index]}
          onSquareClick={() => handleClick(index)}
          highlighted={winner ? winner.includes(index) : false}
        />
      );
    }
    rows.push(
      <div key={i} className="board-row">
        {cols}
      </div>
    );
  }

  return <div>{rows}</div>;
}
