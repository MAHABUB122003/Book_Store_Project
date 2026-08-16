import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const RevenueChart = ({ monthlySales = [] }) => {
    const chartData = [...monthlySales]
        .sort((a, b) => (a._id || "").localeCompare(b._id || ""))
        .slice(-12);

    const labels = chartData.map((entry) => {
        const [, month] = String(entry._id).split("-");
        return monthNames[(Number(month) || 1) - 1];
    });
    const dataValues = chartData.map((entry) => entry.totalSales || 0);
    const orderCounts = chartData.map((entry) => entry.totalOrders || 0);

    const data = {
        labels: labels.length ? labels : ["No data yet"],
        datasets: [
            {
                label: "Revenue (USD)",
                data: dataValues.length ? dataValues : [0],
                backgroundColor: "rgba(245, 158, 11, 0.7)",
                borderColor: "rgba(245, 158, 11, 1)",
                borderWidth: 1,
                borderRadius: 8,
            },
            {
                label: "Orders",
                data: orderCounts.length ? orderCounts : [0],
                backgroundColor: "rgba(11, 18, 41, 0.6)",
                borderColor: "rgba(11, 18, 41, 1)",
                borderWidth: 1,
                borderRadius: 8,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "top",
                labels: { usePointStyle: true },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: "rgba(0,0,0,0.05)" },
            },
            x: {
                grid: { display: false },
            },
        },
    };

    return (
        <div className="w-full h-72">
            <Bar data={data} options={options} />
        </div>
    );
};

export default RevenueChart;
