let sidebar = document.querySelector(".sidebar");
let sidebarBtn = document.querySelector("nav button");
let closeBtn = document.querySelector(".closeBtn");

function openSidebar() {
  sidebar.classList.add("active");
}

sidebarBtn.addEventListener("click", openSidebar);

function closeSidebar(event) {
    console.log(window)
  if (
    event.target.classList.contains("closeBtn") ||
    event.target.classList.contains("sidebar")
  ) {
    sidebar.classList.remove("active");
  }
}

closeBtn.addEventListener("click", closeSidebar);

sidebar.addEventListener("click", closeSidebar);




let fruits = [
    'mango',
    'jackfruit',
    'tormuj',
    'mango',
    'jackfruit',
    'tormuj',
    'mango',
    'jackfruit',
    'tormuj',
    'mango',
    'jackfruit',
    'tormuj',
    'mango',
    'jackfruit',
    'tormuj',
    'mango',
    'jackfruit',
    'tormuj',
    'mango',
    'jackfruit',
    'tormuj',
]


fruits.forEach(fruit => {
    console.log(`I love ${fruit}`)
})
