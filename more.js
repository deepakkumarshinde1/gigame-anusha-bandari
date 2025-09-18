let parent = document.querySelector(".parent");
let child = document.querySelector(".child");
let form = document.querySelector("#form");
let myFiles = document.querySelector("#myFile");

parent.addEventListener("click", () => {
  console.log("parent");
});

child.addEventListener("click", (event) => {
  event.stopPropagation();
  console.log("child");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let _form = new FormData(form);
  //   console.log(_form.get("fullName"));
  //   console.log(_form.get("mobile"));
  let formDetails = {};
  _form.forEach((value, name) => {
    formDetails[name] = value;
  });
  formDetails["profileImage"] = Object.values(myFiles.files);
  console.log(formDetails);
});

// api call
let url = `https://api.escuelajs.co/api/v1/categories`;
let categories = document.querySelector("#categories");
async function getData(url) {
  categories.innerHTML = "Loading ...";
  let response = await fetch(url, { method: "get" });
  let data = await response.json();

  // array
  let lis = data.map((value, index) => {
    return `<li>${value.name}</li>`;
  });
  lis = lis.join(""); // array to string
  categories.innerHTML = lis;
  console.log(lis);
}

getData(url);
