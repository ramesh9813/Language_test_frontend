import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { useAppContext } from "../../context/AppContext";
import "../../style/dashboard.css";

dayjs.extend(isBetween);

const SCORE_MIN = 0;
const SCORE_MAX = 9;
const LEGACY_SCORE_MAX = 100;

const usesLegacyScale = (values = []) => {
  return values.some((value) => {
    const numeric = Number(value);
    return Number.isFinite(numeric) && numeric > SCORE_MAX + 1;
  });
};

const normalizeScore = (value, legacyScale = false) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return null;
  }

  const scaled = legacyScale ? (numeric / LEGACY_SCORE_MAX) * SCORE_MAX : numeric;
  const bounded = Math.min(SCORE_MAX, Math.max(SCORE_MIN, scaled));
  return Number(bounded.toFixed(2));
};

const normalizeEntryScores = (entry = {}) => {
  const normalized = { ...entry };
  const useLegacyScale = usesLegacyScale(
    Object.keys(normalized)
      .filter((key) => key !== "date")
      .map((key) => normalized[key]),
  );

  Object.keys(normalized).forEach((key) => {
    if (key === "date") {
      return;
    }

    const value = normalizeScore(normalized[key], useLegacyScale);
    if (value !== null) {
      normalized[key] = value;
    }
  });

  return normalized;
};

const getAllMetrics = () => [
  "Grammatical",
  "ContextAwareness",
  "Coherence",
  "Cohesion",
  "Clarity",
  "Conciseness",
  "Style",
  "Tone",
  "Spelling",
  "Punctuation",
  "Vocabulary",
  "WordChoice",
  "Readability",
  "Flow",
  "Formatting",
  "Structure",
  "Consistency",
  "Accuracy",
  "Overall",
];

const Dashboard = () => {
  const { user } = useAppContext();
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [timeRange, setTimeRange] = useState("Month");
  const [selectedMetric, setSelectedMetric] = useState("All");
  const [evaluationDataState, setEvaluationDataState] = useState([]);
  const [availableMetrics, setAvailableMetrics] = useState(["Overall"]);
  const [chartType, setChartType] = useState("line");
  const [loading, setLoading] = useState(false);

  const getTimeframeStartDate = (range) => {
    const today = dayjs();
    switch (range) {
      case "Week":
        return today.subtract(6, "day");
      case "Month":
        return today.subtract(29, "day");
      case "Year":
        return today.subtract(364, "day");
      case "Lifetime":
      default:
        return null; // No start date for lifetime
    }
  };

  const fetchData = async () => {
    if (!user?.user_id) return;

    setLoading(true);
    try {
      let url = `${baseUrl}/api/data/history/${user.user_id}`;
      const startDate = getTimeframeStartDate(timeRange);

      if (startDate) {
        // Correct query param syntax
        url += `?startDate=${startDate.toISOString()}&endDate=${dayjs().toISOString()}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        console.error("Failed to fetch history data");
        setEvaluationDataState([]);
        return;
      }

      const data = await response.json();
      const normalizedData = (data || []).map(normalizeEntryScores);
      setEvaluationDataState(normalizedData);

      if (normalizedData.length > 0) {
        // Dynamically determining available metrics from the first data point might be risky if inconsistent,
        // but works if backend sends consistent objects.
        // For now, getAllMetrics() is safer if backend sends all keys.
        // Or we can just use the keys from the first object as before.
        const metrics = Object.keys(normalizedData[0]).filter((key) => key !== "date");
        setAvailableMetrics(metrics);
      } else {
        setAvailableMetrics(["Overall"]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setEvaluationDataState([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [timeRange, user?.user_id]);

  const handleTimeRangeChange = (event) => {
    setTimeRange(event.target.value);
  };

  const handleMetricChange = (event) => {
    setSelectedMetric(event.target.value);
  };

  const handleChartTypeChange = (type) => {
    setChartType(type);
  };

  const chartData = evaluationDataState.map((entry) => {
    const filteredEntry = { name: entry.date };

    if (selectedMetric === "All") {
      Object.keys(entry).forEach((key) => {
        if (key !== "date") {
          filteredEntry[key] = entry[key];
        }
      });
    } else {
      filteredEntry[selectedMetric] = entry[selectedMetric];
    }

    return filteredEntry;
  });

  const getChartMetrics = () => {
    if (selectedMetric === "All") {
      return availableMetrics;
    }
    return [selectedMetric];
  };

  const getColor = (index) => {
    const colors = [
      "#8884d8",
      "#82ca9d",
      "#ffc658",
      "#ff7300",
      "#00ff00",
      "#0000ff",
      "#ff00ff",
      "#00ffff",
    ];
    return colors[index % colors.length];
  };

  const calculateSlope = (metric) => {
    const values = chartData
      .map((item) => item[metric])
      .filter((val) => val !== undefined);

    if (values.length < 2) {
      return { trend: "Insufficient data", value: 0 };
    }

    const n = values.length;
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumXX = 0;

    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += values[i];
      sumXY += i * values[i];
      sumXX += i * i;
    }

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);

    if (slope > 0) {
      return { trend: "Gain", value: slope.toFixed(2) };
    }
    if (slope < 0) {
      return { trend: "Downfall", value: Math.abs(slope).toFixed(2) };
    }
    return { trend: "Stable", value: 0 };
  };

  const getSummaryStats = () => {
    const stats = [];
    const metrics = getChartMetrics();

    metrics.forEach((metric) => {
      const values = chartData
        .map((item) => item[metric])
        .filter((val) => val !== undefined);
      if (values.length > 0) {
        const avg = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(
          2,
        );
        const min = Math.min(...values);
        const max = Math.max(...values);
        const slope = calculateSlope(metric);

        stats.push({
          metric,
          avg: parseFloat(avg),
          min,
          max,
          slope,
        });
      }
    });

    return stats;
  };

  const summaryStats = getSummaryStats();

  return (
    <div className="dashboard-page">
      <h2 className="dashboard-title">Evaluation Dashboard</h2>

      <div className="dashboard-panel">
        <div className="dashboard-controls">
          <div className="dashboard-control-group">
            <label className="dashboard-label">Time Frame:</label>
            <select
              value={timeRange}
              onChange={handleTimeRangeChange}
              className="dashboard-select"
            >
              <option value="Week">Week</option>
              <option value="Month">Month</option>
              <option value="Year">Year</option>
              <option value="Lifetime">Lifetime</option>
            </select>
          </div>

          <div className="dashboard-control-group">
            <label className="dashboard-label">Metric:</label>
            <select
              value={selectedMetric}
              onChange={handleMetricChange}
              className="dashboard-select"
            >
              <option value="All">All Metrics</option>
              {getAllMetrics().map((metric) => (
                <option key={metric} value={metric}>
                  {metric}
                </option>
              ))}
            </select>
          </div>

          <div className="dashboard-control-group">
            <label className="dashboard-label">Chart Type:</label>
            <div className="dashboard-toggle-group">
              <button
                type="button"
                className={`dashboard-toggle-btn ${chartType === "line" ? "active" : ""}`}
                onClick={() => handleChartTypeChange("line")}
              >
                Line Chart
              </button>
              <button
                type="button"
                className={`dashboard-toggle-btn ${chartType === "bar" ? "active" : ""}`}
                onClick={() => handleChartTypeChange("bar")}
              >
                Bar Chart
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-panel">
        <h3 className="dashboard-subtitle">
          {selectedMetric === "All" ? "All Metrics" : selectedMetric}{" "}
          Performance
        </h3>

        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            {chartType === "line" ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[SCORE_MIN, SCORE_MAX]} />
                <Tooltip />
                <Legend />
                {getChartMetrics().map((metric, index) => (
                  <Line
                    key={metric}
                    type="monotone"
                    dataKey={metric}
                    stroke={getColor(index)}
                    activeDot={{ r: 8 }}
                    strokeWidth={2}
                  />
                ))}
              </LineChart>
            ) : (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[SCORE_MIN, SCORE_MAX]} />
                <Tooltip />
                <Legend />
                {getChartMetrics().map((metric, index) => (
                  <Bar key={metric} dataKey={metric} fill={getColor(index)} />
                ))}
              </BarChart>
            )}
          </ResponsiveContainer>
        ) : (
          <div className="dashboard-empty-state">
            <p>No data available for the selected date range.</p>
          </div>
        )}
      </div>

      {summaryStats.length > 0 && (
        <div className="dashboard-panel">
          <h3 className="dashboard-subtitle">Summary Statistics</h3>
          <div className="dashboard-summary-grid">
            {summaryStats.map((stat) => (
              <div key={stat.metric} className="dashboard-summary-card">
                <h4 className="dashboard-summary-title">{stat.metric}</h4>
                <p className="dashboard-summary-text">
                  <strong>Avg:</strong> {stat.avg}
                </p>
                <p className="dashboard-summary-text">
                  <strong>Min:</strong> {stat.min}
                </p>
                <p className="dashboard-summary-text">
                  <strong>Max:</strong> {stat.max}
                </p>
                <p className="dashboard-summary-text">
                  <strong>Trend:</strong>{" "}
                  <span
                    className={`dashboard-trend ${
                      stat.slope.trend === "Gain"
                        ? "dashboard-trend-gain"
                        : stat.slope.trend === "Downfall"
                          ? "dashboard-trend-downfall"
                          : "dashboard-trend-stable"
                    }`}
                  >
                    {stat.slope.trend === "Gain"
                      ? `Gain +${stat.slope.value}`
                      : stat.slope.trend === "Downfall"
                        ? `Downfall -${stat.slope.value}`
                        : stat.slope.trend}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
