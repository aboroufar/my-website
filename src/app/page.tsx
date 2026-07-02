export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
        Deployment check
      </span>
      <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
        Storefront is live.
      </h1>
      <p className="max-w-md text-sm text-neutral-500">
        Next.js + TypeScript + Tailwind, deployed on Vercel. Product catalog,
        cart, and checkout come next.
      </p>
    </main>
  );
}
