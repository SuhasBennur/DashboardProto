import SubTabs from "../components/SubTabs";
import LineChartView from "../components/Charts/LineChartView";
import BarChartView from "../components/Charts/BarChartView";

export default function Charts({ rows }) {

  if (!rows?.length) return <p>No chartable data</p>
  // Try to auto-pick numeric columns for plotting
  const cols = Object.keys(rows[0] || {})
  const numericCols = cols.filter(c => typeof rows[0][c] === 'number')
  const xKey = cols[1] // naive: first column as X
  const yKey = numericCols[0] || null
  return (
    <div className="container">
      <h2>Charts</h2>
      <SubTabs tabs={["Product Trend", "Sales Trend"]}>
        {{
          "Product Trend": <LineChartView rows={rows} xKey={xKey} yKey={yKey} />,
          "Sales Trend": <BarChartView data={rows} />
        }}
      </SubTabs>
    </div>
  );
}
