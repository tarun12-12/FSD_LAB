import React from "react";
import blogData from "../data/blogData";
import BlogCard from "../components/BlogCard";

function Blogs() {
  return (
    <div className="container">
      <h1>Blogs</h1>
      {blogData.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}

export default Blogs;