function StatusCard({ status }) {
  let color = "green";

  if (status === "FAILED") color = "red";
  if (status === "SUCCESS") color = "green";

  return (
    <div className="status-card">
      <h2>Pipeline Status</h2>
      <h3 style={{ color }}>{status}</h3>
    </div>
  );
}

export default StatusCard;