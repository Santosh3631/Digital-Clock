let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

setInterval(() => {
  let date = new Date();
  let h = date.getHours();
  let m = date.getMinutes();
  let s = date.getSeconds();

  if (h >= 12) {
    h = `${h - 12} PM`;
    hrs.innerText = h;
  } else {
    h = `${h} AM`;
    hrs.innerText = h;
  }

  min.innerText = `${m} min`
  sec.innerText = `${s} sec`
}, 1000);