"use client";

import { motion, type Variants } from "motion/react";
import { Hero } from "@/components/sections/Hero";
import { HomeAbout } from "@/components/sections/HomeAbout";
import { HomeExperience } from "@/components/sections/HomeExperience";
import { HomeEducation } from "@/components/sections/HomeEducation";
import { HomeCertificates } from "@/components/sections/HomeCertificates";
import { HomeSkillsCarousel } from "@/components/sections/HomeSkillsCarousel";
import { HomeProjects } from "@/components/sections/HomeProjects";
import { HomeBlog } from "@/components/sections/HomeBlog";
import type { PostMeta } from "@/lib/blog";

const sectionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    filter: "blur(4px)",
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      delay: i * 0.15,
    },
  }),
};

function AnimatedSection({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {children}
    </motion.div>
  );
}

interface HomeSectionsProps {
  posts: PostMeta[];
}

export function HomeSections({ posts }: HomeSectionsProps) {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <AnimatedSection index={0}>
        <section id="sobre-mi">
          <HomeAbout />
        </section>
      </AnimatedSection>
      <AnimatedSection index={1}>
        <section id="experiencia">
          <HomeExperience />
        </section>
      </AnimatedSection>
      <AnimatedSection index={2}>
        <section id="educacion">
          <HomeEducation />
        </section>
      </AnimatedSection>
      <AnimatedSection index={3}>
        <section id="certificados">
          <HomeCertificates />
        </section>
      </AnimatedSection>
      <AnimatedSection index={4}>
        <section id="skills-carrusel">
          <HomeSkillsCarousel />
        </section>
      </AnimatedSection>
      <AnimatedSection index={5}>
        <section id="proyectos">
          <HomeProjects />
        </section>
      </AnimatedSection>
      <AnimatedSection index={6}>
        <section id="blog">
          <HomeBlog posts={posts} />
        </section>
      </AnimatedSection>
    </>
  );
}
