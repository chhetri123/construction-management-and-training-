import Image, { StaticImageData } from "next/image";
import StyledTitle from "@/components/ui/styledTitle";
import Carousel from "@/components/ui/Carousel";
import project1 from "@/assets/construction/projects/image_1.png";
import project2 from "@/assets/construction/projects/image_2.jpg";
import project3 from "@/assets/construction/projects/image_3.jpg";
import project4 from "@/assets/construction/projects/image_4.jpg";

// Project data structure - you'll replace with your actual data
interface Project {
  id: number;
  title: string;
  image: StaticImageData;
  tags: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Harbon college",
    image: project1, // You'll replace this
    tags: "Commercial, New",
  },
  {
    id: 2,
    title: "Harbon college",
    image: project2, // You'll replace this
    tags: "Commercial, New",
  },
  {
    id: 3,
    title: "Harbon college",
    image: project3, // You'll replace this
    tags: "Commercial, New",
  },
  {
    id: 4,
    title: "Harbon college",
    image: project4, // You'll replace this
    tags: "Commercial, New",
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div className="relative group cursor-pointer overflow-hidden rounded-2xl md:min-w-[350px] min-w-[250px] h-[500px] flex-shrink-0">
      <Image
        src={project.image.src}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          borderRadius: "0.75rem",
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0.43%, rgba(0, 0, 0, 0.48) 99.58%)",
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white flex flex-col gap-2">
        <h3 className="text-2xl font-medium">{project.title}</h3>
        <div className="flex gap-2">
          {project.tags.split(",").map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm border border-white/30 rounded-full  bg-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section className="py-20 flex flex-col gap-16" id="projects">
      <div className="section-width flex flex-col gap-6 justify-center items-center">
        <StyledTitle title="our projects" />
        <h2 className="text-4xl md:text-5xl font-bold text-black-80 text-center max-w-xl mx-auto leading-tight">
          We Provide Effective Solution in Construction
        </h2>
      </div>
      <div className="w-full overflow-hidden md:block hidden">
        <Carousel
          scrollBy={400}
          className="w-full"
          initialLeftPadding={64}
          initialRightPadding={128}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Carousel>
      </div>
      <div className="w-full overflow-hidden md:hidden block">
        <div className="flex flex-col gap-6 px-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
