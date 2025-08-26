import React from "react";
import {
  BarChart, Bar,
  LineChart, Line,
  AreaChart, Area,
  PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer
} from 'recharts';

const ChartRenderer = ({ chartType, data, xAxisKey, yAxisKey }) => {
  const colors = ['#00C2A8', '#FF9472', '#F43F5E', '#6366F1'];

  switch (chartType) {
    case "BarChart":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={yAxisKey} fill="#00C2A8" />
          </BarChart>
        </ResponsiveContainer>
      );

    case "LineChart":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey={yAxisKey} stroke="#00C2A8" />
          </LineChart>
        </ResponsiveContainer>
      );

    case "AreaChart":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="color" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00C2A8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#00C2A8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey={yAxisKey} stroke="#00C2A8" fillOpacity={1} fill="url(#color)" />
          </AreaChart>
        </ResponsiveContainer>
      );

    case "PieChart":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip />
            <Legend />
            <Pie
              data={data}
              dataKey={yAxisKey}
              nameKey={xAxisKey}
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#00C2A8"
              label
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      );

    case "RadarChart":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid />
            <PolarAngleAxis dataKey={xAxisKey} />
            <PolarRadiusAxis />
            <Radar dataKey={yAxisKey} stroke="#00C2A8" fill="#00C2A8" fillOpacity={0.6} />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      );

    default:
      return <p className="text-red-500">Unsupported chart type</p>;
  }
};

export default ChartRenderer;
