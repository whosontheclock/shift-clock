/* Shift Clock: draws a work shift as a clock face, colored by who does each task.
   No libraries, no network. Works in a browser or in Node.
   MIT License. Copyright (c) 2026 Who's On The Clock? https://whosontheclock.com/ */
(function (root) {
  "use strict";
  var KINDS = {
    human: { label: "Done by people", color: "#8fa398" },
    with: { label: "People with AI's help", color: "#7e6bb8" },
    ai: { label: "Handed to AI", color: "#4b33a8" },
    robot: { label: "Done by a robot", color: "#c8792b" }
  };

  function time(min) {
    var m = Math.round(min), h = Math.floor(m / 60), r = m % 60;
    return h ? h + "h" + (r ? " " + r + "m" : "") : r + "m";
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* tasks: [{ name, minutes, by }] where by is human, with, ai or robot. Bad rows are left out. */
  function clean(tasks) {
    return (tasks || []).map(function (t) {
      return { name: String(t.name || "").trim(), minutes: Number(t.minutes), by: t.by };
    }).filter(function (t) { return t.minutes > 0 && isFinite(t.minutes) && KINDS.hasOwnProperty(t.by); });
  }

  function totals(tasks) {
    var out = { human: 0, with: 0, ai: 0, robot: 0, all: 0 };
    clean(tasks).forEach(function (t) { out[t.by] += t.minutes; out.all += t.minutes; });
    return out;
  }

  /* Returns the clock as an SVG string. */
  function draw(tasks, options) {
    var o = options || {}, list = clean(tasks), sum = totals(list), all = sum.all;
    var title = o.title || "My shift", C = 210, Y = 236, R = 150, a = -Math.PI / 2, body = "";
    var p = function (r, t) { return (C + r * Math.cos(t)).toFixed(2) + " " + (Y + r * Math.sin(t)).toFixed(2); };
    list.forEach(function (t) {
      var tip = "<title>" + esc((t.name || "Task") + ": " + time(t.minutes) + ", " + KINDS[t.by].label.toLowerCase()) + "</title>";
      if (list.length === 1) {
        body += '<circle cx="' + C + '" cy="' + Y + '" r="' + R + '" fill="' + KINDS[t.by].color + '">' + tip + "</circle>";
        return;
      }
      var b = a + t.minutes / all * 2 * Math.PI;
      body += '<path d="M' + C + " " + Y + " L" + p(R, a) + " A" + R + " " + R + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + p(R, b) +
        ' Z" fill="' + KINDS[t.by].color + '" stroke="#f4f7f4" stroke-width="2">' + tip + "</path>";
      a = b;
    });
    /* one tick for every hour worked */
    var hours = all / 60, ticks = "";
    for (var i = 0; i < Math.floor(hours + 0.001) && i < 24; i++) {
      var t = -Math.PI / 2 + i / hours * 2 * Math.PI;
      ticks += '<path d="M' + p(R + 5, t) + " L" + p(R + 14, t) + '" stroke="#1b1529" stroke-width="2"/>';
      if (i) ticks += '<text x="' + (C + (R + 26) * Math.cos(t)).toFixed(1) + '" y="' + (Y + (R + 26) * Math.sin(t) + 4).toFixed(1) + '" text-anchor="middle" font-size="12" fill="#3f4a44">' + i + "</text>";
    }
    var key = "", x = 0;
    Object.keys(KINDS).forEach(function (k) {
      var col = x % 2, row = Math.floor(x / 2); x++;
      key += '<g transform="translate(' + (28 + col * 190) + " " + (440 + row * 30) + ')"><rect width="14" height="14" fill="' + KINDS[k].color + '"/><text x="22" y="12" font-size="13" fill="#1b1529"><tspan font-weight="700">' + time(sum[k]) + "</tspan> " + KINDS[k].label + "</text></g>";
    });
    var said = Object.keys(KINDS).map(function (k) { return time(sum[k]) + " " + KINDS[k].label.toLowerCase(); }).join(", ");
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 510" width="420" height="510" role="img" aria-label="' + esc(title + ". " + said) + '" font-family="system-ui, -apple-system, Segoe UI, sans-serif">' +
      '<rect width="420" height="510" fill="#f4f7f4"/><text x="210" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#1b1529">' + esc(title.slice(0, 40)) + "</text>" +
      '<circle cx="' + C + '" cy="' + Y + '" r="' + R + '" fill="#d6dfd9"/>' + body + ticks +
      '<circle cx="' + C + '" cy="' + Y + '" r="46" fill="#f4f7f4"/><text x="' + C + '" y="' + (Y + 7) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#1b1529">' + time(all) + "</text>" + key + "</svg>";
  }

  var api = { KINDS: KINDS, time: time, totals: totals, draw: draw };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ShiftClock = api;
})(this);
