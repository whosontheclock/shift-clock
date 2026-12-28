# <img src="img/clock.svg" width="40" alt=""> Shift Clock

Make a clock of your workday that shows what you do, what AI does and what a robot does.

Type in your tasks and the minutes they take. Pick who does each one. The clock redraws as you go, and you can save it as a picture for a slide, a report or a wall.

<img src="img/screen.png" width="820" alt="Shift Clock with a list of coffee shop tasks on the left and a clock on the right, split by who does each task">

## <img src="img/team.svg" width="26" alt=""> What People Can Use It For

- **Career classes.** Students interview someone about their job, then draw that person's day. There's a blank sheet to print for the interview.
- **Team meetings.** Everyone makes a clock before a new tool arrives, and another one a month later. The change is easy to see and easy to talk about.
- **Job seekers.** Put two jobs side by side and see which day you'd enjoy more.
- **Writers.** Turn a list of hours into a picture people understand at a glance.

## <img src="img/spark.svg" width="26" alt=""> Try It

**[Open Shift Clock in your browser](https://whosontheclock.github.io/shift-clock/)**

Want your own copy, or have a classroom with shaky Wi-Fi? Click the green **Code** button above, then **Download ZIP**. Unzip it and open `index.html`. There's nothing to install, and it works without the internet.

## <img src="img/shield.svg" width="26" alt=""> What You Type Stays With You

The page has no tracking and sends nothing anywhere. It's two short files, so you can check. Open your browser's network panel while you use it, or turn off your Wi-Fi and carry on. It doesn't save your list either, so keep the picture if you want it later.

## <img src="img/timecard.svg" width="26" alt=""> Use the Clock in Your Own Page

`clock.js` has no dependencies. Give it a list and it hands back an SVG.

```html
<div id="clock"></div>
<script src="clock.js"></script>
<script>
  document.getElementById("clock").innerHTML = ShiftClock.draw([
    { name: "Serve tables", minutes: 300, by: "human" },
    { name: "Take online orders", minutes: 60, by: "ai" }
  ], { title: "Friday night" });
</script>
```

`by` can be `human`, `with` (a person using AI), `ai` or `robot`. It runs in Node too. `node example.js` saves a clock as `clock.svg` and prints:

```
6h in all, 4h 15m done by people
```

## Good to Know

- It draws what you tell it. It doesn't guess which tasks AI can do.
- The clock fits any length of day. Each tick is one hour worked.
- Very short tasks turn into thin slices. Group the small stuff together.

Want to compare your day with the typical one? Who's On The Clock? has [a time card for more than 900 U.S. jobs](https://whosontheclock.com/), with sources.

## License

The code is free under the [MIT License](LICENSE). The blank sheet is yours to print and hand out. If something breaks, open an issue and say which browser you use.
