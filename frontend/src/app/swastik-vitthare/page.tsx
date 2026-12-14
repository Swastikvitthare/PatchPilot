import type { Metadata } from "next";
import Link from "next/link";

const profile = "https://github.com/Swastikvitthare";
const canonical = "https://swastikvitthare.github.io/PatchPilot/swastik-vitthare/";
const title = "Swastik Vitthare | Developer of PatchPilot";
const description = "Swastik Vitthare builds Python security tools, commerce software, and embedded hardware prototypes. Explore PatchPilot, OCASIA, and MotionLink on GitHub.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { type: "profile", title, description, url: canonical },
};

export default function AuthorPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 text-gray-200">
      <h1 className="text-4xl font-bold text-white">Swastik Vitthare</h1>
      <p className="mt-6 text-lg">I built PatchPilot to help Python developers understand security findings, review suggested patches, and re-scan the changed code.</p>
      <p className="mt-5">You can <Link href="/scanner" className="text-cyan-400 underline">try the scanner</Link> or <a href={profile + "/PatchPilot"} className="text-cyan-400 underline">read the source on GitHub</a>.</p>
      <h2 className="mt-10 text-2xl font-semibold text-white">Other projects</h2>
      <ul className="mt-4 space-y-3">
        <li><a className="text-cyan-400 underline" href={profile + "/Swastikvitthare/blob/main/portfolio/projects/ocasia.md"}>OCASIA</a> brings inventory, orders, and storefronts into one workspace for sellers.</li>
        <li><a className="text-cyan-400 underline" href={profile + "/Swastikvitthare/blob/main/portfolio/projects/motionlink.md"}>MotionLink</a> is my experiment in turning motion sensor readings into PC input.</li>
      </ul>
      <p className="mt-10"><a className="text-cyan-400 underline" href={profile}>Swastik Vitthare on GitHub</a></p>
    </article>
  );
}
