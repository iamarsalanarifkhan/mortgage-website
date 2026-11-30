export const BlogPosts = async () => {
  //   await new Promise((resolve) => setTimeout(resolve, 3000)); // Temporary delay
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch blog posts");
  }
  const data = await response.json();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-2xl border border-gold/30 p-6"
        >
          <h2 className="text-xl font-medium mb-4 capitalize">{post.title}</h2>
          <p className="text-navy/80 leading-relaxed">{post.body}</p>
        </div>
      ))}
    </div>
  );
};
