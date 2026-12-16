export default function DataTable({ rows, title, subtitle, caption, showScenario = false }) {
  const columns = showScenario ? 7 : 6;
  const averageChange =
    rows.length > 0
      ? rows.reduce((total, row) => total + row.changeNumber, 0) / rows.length
      : 0;
  const averageLabel = `${averageChange >= 0 ? '+' : ''}${averageChange.toFixed(1)}%`;

  return (
    <section>
      <header>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {showScenario && <th scope="col">Scenario</th>}
            <th scope="col">Location</th>
            <th scope="col">Region</th>
            <th scope="col">Signal</th>
            <th scope="col">Value</th>
            <th scope="col">Change</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns}>No records match this filter yet. Choose another marker or cluster.</td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.key}>
                {showScenario && <td>{row.scenarioTitle}</td>}
                <td>
                  <strong>{row.city}</strong>
                </td>
                <td>{row.region}</td>
                <td>{row.signal}</td>
                <td>
                  <b>{row.value}</b>
                </td>
                <td>
                  <span aria-hidden="true">{row.trend === 'up' ? '▲ ' : '▼ '}</span>
                  {row.change}
                </td>
                <td>
                  {row.status === 'Accelerating' ? (
                    <strong>{row.status}</strong>
                  ) : row.status === 'Needs care' ? (
                    <em>{row.status}</em>
                  ) : (
                    row.status
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={columns}>
              {rows.length} records in view · average change <strong>{averageLabel}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </section>
  );
}
