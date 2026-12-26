const roles = {
  "Web Developer": ["html", "css", "javascript", "git", "react", "sql"],
  "Python Developer": ["python", "git", "sql", "flask", "oop"],
  "Data Analyst": ["python", "sql", "excel", "statistics", "power bi"]
};

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const need = roles[document.getElementById("role").value];
  const have = document.getElementById("skills").value
    .toLowerCase().split(",").map(s => s.trim());
  const missing = need.filter(s => !have.includes(s));

  let list = "";
  missing.forEach((s, i) => {
    list += `<label><input type="checkbox"> Week ${i + 1}: ${s} seekho
      <a href="https://www.youtube.com/results?search_query=${s}+tutorial+hindi" target="_blank">Video dekho</a></label>`;
  });

  const result = document.getElementById("result");
  result.innerHTML = "<h2></h2><progress max='100'></progress>" + list;

  function showScore() {
    const ticked = result.querySelectorAll("input:checked").length;
    const done = need.length - missing.length + ticked;
    const score = Math.round(done * 100 / need.length);
    result.querySelector("h2").textContent = name + ", aap " + score + "% ready ho";
    result.querySelector("progress").value = score;
  }

  result.onchange = showScore;
  showScore();
});
const form = document.getElementById("form");
const box = document.getElementById("result");
const fields = ["name", "role", "skills"];

function save() {
  const data = {};
  fields.forEach(id => data[id] = document.getElementById(id).value);
  data.ticks = [...box.querySelectorAll("input")].map(c => c.checked);
  localStorage.setItem("career", JSON.stringify(data));
}

form.addEventListener("submit", save);
box.addEventListener("change", save);

const old = JSON.parse(localStorage.getItem("career"));
if (old) {
  fields.forEach(id => document.getElementById(id).value = old[id]);
  form.requestSubmit();
  box.querySelectorAll("input").forEach((c, i) => c.checked = old.ticks[i]);
  box.onchange();
  save();
}