import { Chart, registerables } from "chart.js";
import { createCanvas } from "canvas";
import http from "http";

Chart.register(...registerables);

const showDataLabels = {
  id: "showDataLabels",
  afterDatasetDraw(chart) {
    const { ctx } = chart;
    chart.data.datasets.forEach((dataset, i) => {
      const meta = chart.getDatasetMeta(i);
      meta.data.forEach((element, index) => {
        const value = dataset.data[index];
        const { x, y } = element.tooltipPosition();
        ctx.fillStyle = "rgb(0,0,0)";
        ctx.font = "bold 12px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(value, x, y - 10);
      });
    });
  },
};
function createChart(ctx, type, data, options) {
  return new Chart(ctx, {
    type,
    data,
    options: {
      ...options,
      responsive: false,
      devicePixelRatio: 2,
      maintainAspectRatio: false,
      plugins: {
        ...options.plugins,
        showDataLabels,
      },
    },
    plugins: [showDataLabels],
  });
}

const server = http.createServer((req, res) => {
  const width = 400;
  const height = 400;

  const canvas1 = createCanvas(width, height);
  const ctx1 = canvas1.getContext("2d");
  ctx1.fillStyle = "white";
  ctx1.fillRect(0, 0, width, height);
  const barData = {
    labels: ["Ikhwan", "elo", "gue"],
    datasets: [
      {
        label: "contoh aja bang",
        data: [65, 59, 80],
        backgroundColor: [
          "rgba(248, 11, 63, 1)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
  const barOptions = {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };
  createChart(ctx1, "bar", barData, barOptions);

  const canvas2 = createCanvas(width, height);
  const ctx2 = canvas2.getContext("2d");
  ctx2.fillStyle = "white";
  ctx2.fillRect(0, 0, width, height);
  const lineData = {
    labels: ["Nanda", "Budi", "Sari"],
    datasets: [
      {
        label: "Penjualan",
        data: [10, 20, 30],
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };
  const lineOptions = {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };
  createChart(ctx2, "line", lineData, lineOptions);

  const canvas3 = createCanvas(width, height);
  const ctx3 = canvas3.getContext("2d");
  ctx3.fillStyle = "white";
  ctx3.fillRect(0, 0, width, height);
  const pieData = {
    labels: ["Andi", "Budi", "Cici"],
    datasets: [
      {
        label: "Penjualan",
        data: [300, 50, 100],
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
  const pieOptions = {};
  createChart(ctx3, "pie", pieData, pieOptions);

  // Chart 4: Doughnut Chart
  const canvas4 = createCanvas(width, height);
  const ctx4 = canvas4.getContext("2d");
  ctx4.fillStyle = "white";
  ctx4.fillRect(0, 0, width, height);
  const doughnutData = {
    labels: ["Dedi", "Eka", "Fani"],
    datasets: [
      {
        label: "Penjualan",
        data: [40, 30, 30],
        backgroundColor: [
          "rgba(255, 159, 64, 0.2)",
          "rgba(153, 102, 255, 0.2)",
          "rgba(255, 99, 132, 0.2)",
        ],
        borderColor: [
          "rgba(255, 159, 64, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 99, 132, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
  const doughnutOptions = {};
  createChart(ctx4, "doughnut", doughnutData, doughnutOptions);

  // Create HTML response with all charts
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Charts</title>
    </head>
    <body>
      <h1>4 Charts</h1>
      <div>
        <h2>Bar Chart</h2>
        <img src="data:image/png;base64,${canvas1
          .toBuffer("image/png")
          .toString("base64")}" />
      </div>
      <div>
        <h2>Line Chart</h2>
        <img src="data:image/png;base64,${canvas2
          .toBuffer("image/png")
          .toString("base64")}" />
      </div>
      <div>
        <h2>Pie Chart</h2>
        <img src="data:image/png;base64,${canvas3
          .toBuffer("image/png")
          .toString("base64")}" />
      </div>
      <div>
        <h2>Doughnut Chart</h2>
        <img src="data:image/png;base64,${canvas4
          .toBuffer("image/png")
          .toString("base64")}" />
      </div>
    </body>
    </html>
  `;

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(html);
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
