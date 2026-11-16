/* Reading-progress strip. One marker per section on the page; a runner moves along the
   track as you scroll and each marker lights up when its section is reached.
   Decorative (aria-hidden); static under prefers-reduced-motion. */
(function () {
  "use strict";
  var secs = Array.prototype.slice.call(document.querySelectorAll("main .section, main .prose h2, main .case .abstract"));
  if (secs.length < 2) return;
  var bar = document.createElement("div"); bar.className = "prog"; bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = '<div class="prog-track"><i class="prog-fill"></i><b class="prog-run"></b></div><span class="prog-count"></span>';
  var track = bar.firstChild, fill = track.children[0], run = track.children[1], count = bar.lastChild;
  var marks = secs.map(function (_, i) {
    var m = document.createElement("u"); m.style.left = ((i + 1) / secs.length * 100) + "%"; track.appendChild(m); return m;
  });
  document.body.appendChild(bar);
  function update() {
    var max = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, Math.max(0, scrollY / max)), got = 0;
    fill.style.width = (p * 100) + "%"; run.style.left = (p * 100) + "%";
    secs.forEach(function (el, i) {
      var on = el.getBoundingClientRect().top < innerHeight * 0.6 || p > 0.995;
      marks[i].classList.toggle("on", on); if (on) got++;
    });
    count.textContent = got + "/" + secs.length;
  }
  addEventListener("scroll", update, { passive: true }); addEventListener("resize", update); addEventListener("load", update); update();
})();
