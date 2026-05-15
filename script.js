let likeBtn = document.getElementById("like");
let likesText = document.getElementById("likesText");

let likes = 0;

likeBtn.addEventListener("click", () => {

  if (likeBtn.innerText === "🤍") {
    // increase
    likes++;
    likeBtn.innerText = "❤️";
  } else {
    // decrease
    if (likes > 0) {
      likes--;
    }
    likeBtn.innerText = "🤍";
  }

  // animation
  likeBtn.classList.add("liked");
  setTimeout(() => {
    likeBtn.classList.remove("liked");
  }, 200);

  likesText.innerText = likes + " Likes";
});