console.log("script.js loaded");
//let endpoint = "https://api.giphy.com/v1/gifs/search?api_key=vCxYvz1nPzQi2ju1H1nKR28giU81COin&q=dogs&limit=5&offset=0&rating=g&lang=en&bundle=messaging_non_clips";

let images = [];









async function getGifs(endpoint) {
    const response = await fetch(endpoint);
    const data = await response.json();
    console.log("data.length: " + data.data.length);

    let imgsToDelete = document.querySelectorAll("#Needing-To-Delete");
    imgsToDelete.forEach((img) => {
        img.remove();
    })

    let gifContainer = document.querySelector("#gif-container");
    for (let i = 0; i < data.data.length; i++){
        const url = data.data[i].images.original.url;
        console.log(url);
        gifContainer.innerHTML += `<img id = "Needing-To-Delete" src=${url} class = "col-3 mb-3">`;
    }
}


let searchButton = document.querySelector("#fetch-gif-btn");

searchButton.addEventListener("click", () => {
    console.log("button click!");
    var x = document.getElementById("search-input").value;
    console.log(x);
    let endpoint = "https://api.giphy.com/v1/gifs/search?api_key=vCxYvz1nPzQi2ju1H1nKR28giU81COin&q=" + x + "&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips";
    getGifs(endpoint);
    });