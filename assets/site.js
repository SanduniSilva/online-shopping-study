const metrics = {
  purchase: {
    title: "Share of sessions ending in a purchase",
    values: [24.93, 14.09],
    max: 30,
    unit: "%",
    axis: "30%",
    spokenUnit: "percent",
    note: "New visitors had a 10.83 percentage point higher purchase rate. The 95% confidence interval was 8.67–13.00 points (two-proportion test, p < .001).",
  },
  pages: {
    title: "Average product pages per session",
    values: [18.06, 34.46],
    max: 40,
    unit: "",
    axis: "40 pages",
    spokenUnit: "pages",
    note: "Returning visitors viewed 16.40 more product pages per session on average. The HC3 95% confidence interval was 15.13–17.66 pages.",
  },
};

const buttons = document.querySelectorAll("[data-metric]");
const heading = document.querySelector("#comparison-title");
const readout = document.querySelector("#comparison-values");
const footnote = document.querySelector("#comparison-note");
const axis = document.querySelector("#scale-max");
const valueLabels = [document.querySelector("#new-value"), document.querySelector("#returning-value")];
const bars = [document.querySelector("#new-bar"), document.querySelector("#returning-bar")];

for (const button of buttons) {
  button.addEventListener("click", () => {
    const metric = metrics[button.dataset.metric];
    for (const control of buttons) {
      control.setAttribute("aria-pressed", String(control === button));
    }
    heading.textContent = metric.title;
    footnote.textContent = metric.note;
    axis.textContent = metric.axis;
    metric.values.forEach((value, index) => {
      valueLabels[index].textContent = value.toFixed(2) + metric.unit;
      bars[index].style.setProperty("--value", `${value / metric.max * 100}%`);
    });
    readout.textContent = `New visitors ${metric.values[0]} ${metric.spokenUnit}. Returning visitors ${metric.values[1]} ${metric.spokenUnit}.`;
  });
}
