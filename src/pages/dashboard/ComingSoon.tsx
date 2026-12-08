function ComingSoon({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      <div className="mt-6 rounded-2xl border border-dashed border-gray-300 p-12 text-center text-gray-500">
        The {title} page is coming soon.
      </div>
    </div>
  );
}

export default ComingSoon;