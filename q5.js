//Create a fetch call to https://jsonplaceholder.typicode.com/posts?_limit=5 with res.ok check, try / catch and a loading message. Show the five titles with template literals.
async function loadPosts() {
  try {
    const response = await fetch("https://dummyjson.com/posts?limit=5");

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    const data = await response.json();
    const posts = data.posts;

    posts.forEach(function (post) {
      console.log(`Post ${post.id}: ${post.title}`);
    });
  } catch (error) {
    console.log("Could not load posts:", error.message);
  }
}

loadPosts();
