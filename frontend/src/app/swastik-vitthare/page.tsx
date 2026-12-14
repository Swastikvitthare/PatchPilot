import type { Metadata } from "next";

const profile = "https://github.com/Swastikvitthare";
const canonical = "https://swastikvitthare.github.io/PatchPilot/swastik-vitthare/";
const title = "Swastik Vitthare | Learner and Developer";
const description = "Swastik Vitthare is a learner and developer exploring software, AI, security, and embedded hardware. Browse 59 projects, components, and experiments on GitHub.";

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
      <p className="mt-6 text-lg">I’m a learner and developer. I explore how software works by building things I can use, from a digital reading library to a motion controller for my PC.</p>
      <p className="mt-5"><a href={profile} className="text-cyan-400 underline">Visit my GitHub profile</a> or <a href={profile + "/Swastikvitthare/blob/main/portfolio/README.md"} className="text-cyan-400 underline">browse all 59 entries in my engineering directory</a>. The directory includes projects, individual components, prototypes, and research notes across six areas.</p>
      <h2 className="mt-10 text-2xl font-semibold text-white">Selected work</h2>
      <ul className="mt-4 space-y-3">
        <li><a className="text-cyan-400 underline" href={profile + "/Swastikvitthare/blob/main/portfolio/projects/ocasia.md"}>OCASIA</a> brings inventory, orders, and storefronts into one workspace for sellers.</li>
        <li><a className="text-cyan-400 underline" href={profile + "/Swastikvitthare/blob/main/portfolio/projects/motionlink.md"}>MotionLink</a> is my experiment in turning motion sensor readings into PC input.</li>
        <li><a className="text-cyan-400 underline" href={profile + "/PatchPilot"}>PatchPilot</a> helps Python developers review security findings and re-scan suggested fixes.</li>
      </ul>
    </article>
  );
}
