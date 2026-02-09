import "../styles/monthlyView.css";

function MonthlyView() {
  return (
    <div className="monthly-page">
      <h1>Monthly Attendance</h1>

      <table>
        <thead>
          <tr>
            <th>Month</th>
            <th>Present</th>
            <th>Total</th>
            <th>Percentage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>January</td>
            <td>20</td>
            <td>25</td>
            <td>80%</td>
          </tr>
          <tr>
            <td>February</td>
            <td>18</td>
            <td>24</td>
            <td>75%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default MonthlyView;
