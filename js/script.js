import { posts } from "./data/posts.js";
import { addTheEntry } from "./utils/postPublisher.js";

const tagsContainer = document.querySelector(".tags-container");
const allPosts = posts[0].items;
tagsContainer.addEventListener("click", (event) => {
  let selectedTag = event.target.dataset.tag;

  if (!selectedTag) return;

  if (selectedTag === "all") {
    return addTheEntry(allPosts);
  }

  let filteredPostsByTags = allPosts.filter((item) =>
    item.tags.includes(selectedTag),
  );
  addTheEntry(filteredPostsByTags);
});

addTheEntry(allPosts);
