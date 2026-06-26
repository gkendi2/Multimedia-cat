const video = document.getElementById("wildlifeVideo");
const button = document.getElementById("videoButton");

let hidden = false;

button.addEventListener("click", function () {
    if (!hidden) {
        video.pause();
        video.style.display = "none";
        button.textContent = "Show & Play Video";
        hidden = true;
    } else {
        video.style.display = "block";
        video.play();
        button.textContent = "Hide Video";
        hidden = false;
    }
});