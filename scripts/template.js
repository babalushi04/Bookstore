// Liefert NUR HTML-Strings, kein DOM-Manipulieren hier

function commentsHTML(i) {
  const list = books[i].comments ?? [];
  return list.map(c => `
    <div class="single-comment-box">
      <p class="comment-name"><b>${c.name}:</b></p>
      <p class="comment-text">${c.comment}</p>
    </div>
  `).join("");
}

function getHeartIcon(i) {
  return books[i].liked ? "❤️" : "🤍";
}

function getBookTemplate(i) {
  const b = books[i];
  return `
  <article class="book-template">
    <div class="book-title"><h2>${b.name}</h2></div>

    <div class="show-book">
      <img class="buchcover" src="./assets/pics/book-pics.png" alt="Buchcover">
    </div>

    <div class="price-and-likes">
      <p class="book-price">${b.price.toFixed(2)} €</p>
      <div class="book-likes-box">
        <span id="likes_${i}" class="likes">${b.likes}</span>
        <button id="heart_${i}" class="heart" onclick="toggleLikes(${i})">${getHeartIcon(i)}</button>
      </div>
    </div>

    <div class="book-info-box">
      <div class="book-infos">
        <p>Autor: ${b.author}</p>
        <p>Erscheinungsjahr: ${b.publishedYear}</p>
        <p>Genre: ${b.genre}</p>
      </div>
    </div>

    <div class="comments-box">
      <div class="comment-headline"><h3>Kommentare</h3></div>
      <div id="comments_${i}" class="comments-html-box">
        ${commentsHTML(i)}
      </div>
      <div class="write-send-comment">
        <input class="comment_input" id="comment_input_${i}" type="text" placeholder="Schreibe einen Kommentar">
        <button class="send_comment_button" onclick="addComment(${i})">Senden</button>
      </div>
    </div>
  </article>`;
}
