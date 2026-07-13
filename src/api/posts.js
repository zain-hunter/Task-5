const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

/**
 * Fetch all posts from the API.
 * Throws an error if the request fails so callers can handle it.
 */
export async function fetchPosts() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.status}`);
  }

  return response.json();
}

/**
 * Create a new post via the API.
 * jsonplaceholder doesn't persist data, but it returns the created
 * resource (with a new id) so we can add it to local state.
 */
export async function createPost({ title, body }) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify({
      title,
      body,
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to create post: ${response.status}`);
  }

  return response.json();
}
