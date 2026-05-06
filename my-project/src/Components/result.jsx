function Result({ total, percentage }) {
  return (
    <div className="result">
      <h2>Total Marks: {total}</h2>
      <h2>Percentage: {percentage}%</h2>
    </div>
  );
}

export default Result;