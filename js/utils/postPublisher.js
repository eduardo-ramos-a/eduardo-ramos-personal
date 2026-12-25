import { posts } from "../data/posts.js";

const entriesSection = document.getElementById("entries");

function createEntryInSection() {
  const articleElement = document.createElement("article");
  entriesSection.appendChild(articleElement);
}

function addTheEntry() {
  entriesSection.innerHTML = panelHTML;
}

const panelHTML = `
  ${posts
    .map(
      (tag) => `
  ${tag.items
    .toReversed()
    .map(
      (item) => `
      <article class="article-container">
      <h4 class="post-title">${item.title}</h4>
      <p class="article-filling">${item.note}</p>
      <p class="date"><time> ${item.timedate} </time></p>
      </article>
  `,
    )
    .join("")}
`,
    )
    .join("")}
  `;

export { createEntryInSection };

addTheEntry();
