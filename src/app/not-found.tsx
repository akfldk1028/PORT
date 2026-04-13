import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen px-8">
      <div className="text-center">
        <h1 className="text-[120px] font-bold leading-none text-[#0a0a0a]">404</h1>
        <p className="text--delta mt-4 mb-8">Page not found</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 border border-[#0a0a0a] text-[#0a0a0a] text-sm uppercase tracking-wider no-underline hover:bg-[#0a0a0a] hover:text-white transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
