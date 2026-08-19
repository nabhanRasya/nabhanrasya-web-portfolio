import Head from "next/head";
import { useRef } from "react";
import Cursor from "../../components/Cursor";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import ContentSection from "../../components/ContentSection";
import data from "../../data/portfolio.json";
import { useIsomorphicLayoutEffect } from "../../utils";
import { stagger } from "../../animations";
import { getAllProjects, getProjectBySlug } from "../../utils/projects";

export default function ProjectDetail({ project }) {
  const title = useRef();
  const image = useRef();

  useIsomorphicLayoutEffect(() => {
    stagger([title.current, image.current], { y: 30 }, { y: 0 });
  }, []);

  return (
    <>
      <Head>
        <title>{`${project.title} - ${data.name}`}</title>
        <meta name="description" content={project.description} />
      </Head>
      {data.showCursor && <Cursor />}
      <div
        className={`container mx-auto mt-10 ${
          data.showCursor && "cursor-none"
        }`}
      >
        <Header isBlog={true} />
        <main className="mt-10 flex flex-col">
          <img
            ref={image}
            className="w-full h-96 rounded-lg shadow-lg object-cover"
            src={project.image}
            alt={project.title}
          />
          <h1
            ref={title}
            className="mt-10 text-4xl mob:text-2xl laptop:text-6xl text-bold"
          >
            {project.title}
          </h1>
          <p className="mt-2 text-xl max-w-4xl opacity-50">
            {project.description}
          </p>
          <ContentSection content={project.content} />
        </main>
        <Footer />
      </div>
    </>
  );
}

export async function getStaticProps({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return { notFound: true };
  }

  return {
    props: {
      project: {
        ...project,
      },
    },
  };
}

export async function getStaticPaths() {
  return {
    paths: getAllProjects().map((project) => ({
      params: { slug: project.slug },
    })),
    fallback: false,
  };
}
