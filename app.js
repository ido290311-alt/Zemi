const musicFiles = document.getElementById("musicFiles");
const songList = document.getElementById("songList");
const audioPlayer = document.getElementById("audioPlayer");
const songTitle = document.getElementById("songTitle");

musicFiles.addEventListener("change", function() {
  songList.innerHTML = "";

  Array.from(musicFiles.files).forEach(function(file) {
    const item = document.createElement("li");
    const button = document.createElement("button");

    button.textContent = file.name;

    button.onclick = function() {
      audioPlayer.src = URL.createObjectURL(file);
      songTitle.textContent = file.name;
      audioPlayer.play();
    };

    item.appendChild(button);
    songList.appendChild(item);
  });
});
