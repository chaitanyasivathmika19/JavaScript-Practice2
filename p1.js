
  function validateForm() {
    let name = document.getElementById("name").value;
    if (name === "") {
      alert("Name cannot be empty!");
      return false; // Prevent form submission
    }
    return true;
  }

  // Shared Output box function
function show(msg) {
  let output = document.getElementById("output");
  if (output) {
    output.innerHTML += msg + "<br>";
  }
}

// Hello function
function sayHello() {
  show("Hello!");
}

// --- For index.html ---
if (document.getElementById("title")) {
  document.getElementById("title").innerHTML = "Hiii Guyyss";
  document.getElementById("demo").innerHTML = "Current Year: " + new Date().getFullYear();
  show("Page loaded. Current Date: " + new Date());

  // Dynamic button inside div
  let btn = document.createElement("button");
  btn.innerText = "Click Me!";
  btn.style.backgroundColor = "red";
  btn.style.color = "white";
  btn.onclick = () => show("Dynamic Button Clicked!");
  document.querySelector("div").prepend(btn);

  // Div hover effects
  let div = document.querySelector("div");
  div.onmouseover = () => {
    div.style.backgroundColor = "red";
    div.innerText = "This is how it works";
    show("Div hovered!");
  };
  div.onmouseout = () => {
    div.style.backgroundColor = "white";
    div.innerHTML = "<p>para 1</p><p>para 2</p>";
    show("Div mouse out!");
  };

  // HoverMe text color change
  const p = document.getElementById("hoverMe");
  p.addEventListener("mouseover", () => {
    p.style.color = "red";
    show("Hover text turned red");
  });
  p.addEventListener("mouseout", () => {
    p.style.color = "black";
    show("Hover text turned black");
  });

  // Form Validation
  window.validateForm = function () {
    let name = document.getElementById("name").value;
    if (name === "") {
      show("❌ Name cannot be empty!");
      return false;
    }
    show("✅ Form submitted with Name: " + name);
    return false; // prevent actual form submission
  };
}

// --- For p1.html ---
if (document.getElementById("myBtn")) {
  let x = document.getElementById("myBtn");
  x.addEventListener("mouseover", () => show("Moused over!"));
  x.addEventListener("click", () => show("Clicked!"));
  x.addEventListener("mouseout", () => show("Moused out!"));



  // Hover effect for <p>
  const p = document.getElementById("hoverMe");
  p.addEventListener("mouseover", () => {
    p.style.color = "red";
    show("Hover text turned red");
  });
  p.addEventListener("mouseout", () => {
    p.style.color = "black";
    show("Hover text turned black");
  });
}
