"use client"
const Error = ({error, reset}) => {
  return (
    <section className="bg-ivory text-navy min-h-[60vh] flex flex-col gap-6 items-center justify-center">
      <h2 className="text-2xl font-light">Failed to fetch blog posts</h2>
      <button
        onClick={reset}
        className="bg-navy text-ivory px-8 py-3 rounded-lg cursor-pointer"
      >
        Try Again
      </button>
    </section>
  );
}

export default Error