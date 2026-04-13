import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="flex items-center justify-center min-h-screen px-8">
      <div className="max-w-lg text-center">
        <h1 className="text-[52px] font-semibold leading-tight mb-8">Contact</h1>
        <p className="text--delta text-[#0a0a0a] mb-6">
          Feel free to reach out for collaborations, opportunities, or just to say hello.
        </p>
        <div className="text--epsilon text-[#0a0a0a] space-y-2">
          <p>Dong Hyeon Kim</p>
        </div>
      </div>
    </div>
  );
}
