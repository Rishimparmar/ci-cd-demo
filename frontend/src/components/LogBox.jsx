function LogBox({ logs }) {
  return (
    <div className="logs">
      <h2>Pipeline Logs</h2>

      {logs.map((log, index) => (
        <p key={index}>{log}</p>
      ))}
    </div>
  );
}

export default LogBox;