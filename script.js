const container = document.querySelector(".container");
let display = document.querySelector(".display");
let str = "";

container.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const key = btn.dataset.key;
  const isOperator = (char) => "+*/".includes(char);
  if (!str && isOperator(key)) return;

  switch (key) {
    case "C":
      display.value = "";
      str = "";
      return;
    case "=":
      try {
        const result = eval(str);
        if (!isFinite(result)) throw Error();
        display.value = result;
        str = String(result);
      } catch {
        display.value = "Error";
        str = "";
      }
      return;
  }
  str += key;
  display.value = str;
});
