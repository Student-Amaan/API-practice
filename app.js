async function secondApi() {
  try {
    let response = await fetch("https://images-api.nasa.gov/search?q=moon");
    console.log(response);
    const data = await response.json();

    const firstImage = data.collection.items[0].links[0].href;

    console.log(firstImage);

    const list = document.getElementById("userlist");

    data.collection.items.slice(0, 5).forEach((item) => {
      if (item.links) {
        let img = document.createElement("img");
        img.src = item.links[0].href;
        img.width = 300;
        img.style.margin = "10px";

        list.appendChild(img);
      }
    });
  } catch (error) {
    console.log("error", error.massage);
  }
}

console.log(secondApi());
