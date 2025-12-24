import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function LineChartView({ rows, xKey, yKey }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={rows}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip 
        contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", color: "black" }}
  itemStyle={{ color: "black" }}
  labelStyle={{ color: "black" }}
  />
        {yKey && <Line type="monotone" dataKey={yKey} stroke="#82ca9d" />}
      </LineChart>
    </ResponsiveContainer>
  );
}
