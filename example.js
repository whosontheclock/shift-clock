// Draws a clock from a list of tasks and saves it as clock.svg. Run it with: node example.js
const fs = require("fs");
const { draw, totals, time } = require("./clock.js");

const tasks = [
  { name: "Teach three classes", minutes: 180, by: "human" },
  { name: "Plan next week's lab", minutes: 60, by: "with" },
  { name: "Grade quizzes", minutes: 45, by: "ai" },
  { name: "Meet with students", minutes: 75, by: "human" }
];

fs.writeFileSync("clock.svg", draw(tasks, { title: "Science teacher, Tuesday" }));
const t = totals(tasks);
console.log(time(t.all) + " in all, " + time(t.human) + " done by people");
