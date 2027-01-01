const entriesSection = document.getElementById("entries");

function addTheEntry(posts) {
  entriesSection.innerHTML = panelHTML(posts);
}

const panelHTML = (lista) =>
  lista
    .toReversed()
    .map(
      (item) =>
        `   
      <article class="article-container">
      <h4 class="post-title">${item.title}</h4>
      <p class="article-filling">${item.note}
      <img src="${item.image}" alt="" class="support-image">
      </p>      
      <p class="date"><time> ${item.timedate} </time></p>
      </article>
  `,
    )
    .join("");

export { addTheEntry };
