# Post Feed App

A simple React Post Feed application built with Vite. It has three pages —
Home, Posts, and Create Post — and fetches/creates posts using the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) API.

## Features

- **Home** — landing page with a button that navigates to Posts (`useNavigate`).
- **Posts** — fetches all posts on mount, shows a loading message while
  fetching and an error message if the request fails, renders each post as a
  `PostCard`, and includes an "Add a New Post" form at the bottom.
- **Create Post** — a dedicated page with a form that submits a new post to
  the API.
- **Navbar** — navigation links to Home, Posts, and Create Post using
  `NavLink` (active link is highlighted).
- **PostForm** — a single reusable, controlled form component (used on both
  the Posts and Create Post pages) that:
  - Uses **one state object** (`{ title, body }`) and **one `onChange`
    handler** for both fields.
  - Validates that both fields are filled in before submitting.
  - Resets after a successful submission.

## Project Structure

```
src/
  api/
    posts.js          # fetchPosts / createPost helpers
  components/
    Navbar.jsx
    PostCard.jsx
    PostForm.jsx
  pages/
    Home.jsx
    Posts.jsx
    CreatePost.jsx
  App.jsx
  main.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build

```bash
npm run build
```

## API

Posts are fetched from and posted to:

```
https://jsonplaceholder.typicode.com/posts
```

Note: JSONPlaceholder is a mock API — it doesn't actually persist new posts,
but it does return a valid response (with a fake new id), which the app uses
to add the new post to the local list of posts on the Posts page.
