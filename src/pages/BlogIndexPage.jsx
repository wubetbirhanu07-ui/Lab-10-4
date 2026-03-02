// import {blogs} from '../lib/posts'

import { Link } from "react-router-dom";
import { posts } from "../lib/posts";

const BlogIndexPage = () => {
  return (
    <div>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/blog/${post.slug}`}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogIndexPage;