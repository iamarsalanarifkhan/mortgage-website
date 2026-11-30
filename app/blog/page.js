import { BlogPosts } from "../components/BlogPosts";
import { Suspense } from "react";
const BlogPage = () => {
  return (
    <section className="bg-ivory text-navy px-6 md:px-16 lg:px-24 py-16">
      <h1 className="text-3xl md:text-5xl font-light mb-10">Blog</h1>
      <Suspense
        fallback={
          <p className="text-xl font-light animate-pulse">
            Loading blog posts...
          </p>
        }
      >
        <BlogPosts />
      </Suspense>
    </section>
  );
};
export default BlogPage;
