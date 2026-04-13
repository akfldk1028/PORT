import { notFound } from "next/navigation";
import Image from "next/image";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description[0]?.slice(0, 160),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="flex-1 flex flex-wrap overflow-x-hidden [&>*]:basis-full">
      <section className="project-detail archi-grid">
        {/* Left: Info sidebar */}
        <div className="project-detail-side">
          <div className="project-detail-side__container">
            <h1 className="text--beta mb-4 text-[#0a0a0a]">{project.title}</h1>

            <div className="text--epsilon pt-0.5 text-[#0a0a0a]">
              {project.meta.map((m) => (
                <div key={m.key} className="flex gap-1 mb-1">
                  <span className="font-medium whitespace-nowrap">{m.key}:</span>
                  <p className="m-0">{m.value}</p>
                </div>
              ))}
            </div>

            <div className="text--delta mt-8 mb-8 text-[#0a0a0a]">
              {project.description.map((para, i) => (
                <p key={i} className={i > 0 ? "mt-4" : ""}>
                  {para}
                </p>
              ))}
            </div>

            {/* Mobile-only extended info */}
            <div className="hidden max-[719px]:block text--delta text-[#0a0a0a]">
              {project.description.map((para, i) => (
                <p key={i} className={i > 0 ? "mt-4" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Image gallery */}
        <div className="project-detail__gallery">
          {project.images.map((img, i) => (
            <figure
              key={i}
              className={`gallery-item m-0 ${img.small ? "w-[calc(50%-16px)]" : "w-full"}`}
            >
              <Image
                src={img.src}
                alt={img.caption || project.title}
                width={img.small ? 600 : 1200}
                height={img.small ? 400 : 800}
                className="w-full h-auto"
              />
              {img.caption && (
                <figcaption className="text-xs text-[#abafb2] mt-1">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
