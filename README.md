# Web-Development-day-124
Api routes in next.js


Next.js API Routes are a feature of Next.js that allows you to create server-side logic and APIs within your Next.js application. These API routes are implemented using files in the `pages/api` directory of your Next.js project. When you deploy your Next.js application, these API routes are automatically served as serverless functions.
Location: Inside the pages/api folder.
Routing: Each file becomes an API endpoint. (pages/api/Home.js :- /api/Home).
Serverless: Each route is deployed as a serverless function.
Use Cases: Authentication, form handling, database queries, external API calls.
Handling Different Methods :
In Next.js API Routes, you can manage multiple HTTP methods (GET, POST, PUT, DELETE, etc.) inside a single route by checking req.method. This allows one endpoint to handle different types of operations efficiently.
// pages/api/posts.js
export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json({ message: "Fetching posts" });
  } else if (req.method === "POST") {
    res.status(201).json({ message: "Post created" });
  } else {
    res.status(405).json({ error: "Method Not Allowed" });
  }
}
