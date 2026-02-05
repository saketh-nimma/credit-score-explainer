const payment = document.getElementById("payment");
const utilization = document.getElementById("utilization");
const history = document.getElementById("history");
const inquiries = document.getElementById("inquiries");
const mix = document.getElementById("mix");

const scoreEl = document.getElementById("score");
const ratingEl = document.getElementById("rating");

const paymentVal = document.getElementById("paymentVal");
const utilVal = document.getElementById("utilVal");
const historyVal = document.getElementById("historyVal");
const inqVal = document.getElementById("inqVal");
const mixVal = document.getElementById("mixVal");

let chart;

function updateValues() {
  paymentVal.textContent = payment.value + "%";
  utilVal.textContent = utilization.value + "%";
  historyVal.textContent = history.value;
  inqVal.textContent = inquiries.value;
  mixVal.textContent = mix.value;
}

function calculateScore() {
  const score =
    (payment.value * 3.5) +
    ((100 - utilization.value) * 3) +
    (history.value * 5) +
    ((10 - inquiries.value) * 8) +
    (mix.value * 10);

  const finalScore = Math.min(850, Math.max(300, Math.round(score)));

  scoreEl.textContent = finalScore;

  if (finalScore >= 800) ratingEl.textContent = "Excellent";
  else if (finalScore >= 740) ratingEl.textContent = "Very Good";
  else if (finalScore >= 670) ratingEl.textContent = "Good";
  else if (finalScore >= 580) ratingEl.textContent = "Fair";
  else ratingEl.textContent = "Poor";

  updateChart();
}

function updateChart() {
  const data = [
    payment.value * 0.35,
    (100 - utilization.value) * 0.30,
    history.value * 0.15,
    (10 - inquiries.value) * 0.10,
    mix.value * 0.10
  ];

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("scoreChart"), {
    type: "doughnut",
    data: {
      labels: [
        "Payment History",
        "Utilization",
        "Length of History",
        "New Credit",
        "Credit Mix"
      ],
      datasets: [{
        data: data
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });
}

document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", () => {
    updateValues();
    calculateScore();
  });
});

updateValues();
calculateScore();
