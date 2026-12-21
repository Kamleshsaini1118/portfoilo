import React from "react";
import AboutSection from "../components/AboutSection";
import ExperienceSection from "../components/ExperienceSection";
import TechSection from "../components/TechSection";
import AchivementSection from "../components/AchivementSection";
import PageWrapper from "../components/PageWrapper";

const AboutPage = () => {
  return (
    <PageWrapper>
      <AboutSection />
      <ExperienceSection showTitle={true} />
      <TechSection showTitle={true} />
      <AchivementSection />
    </PageWrapper>
  );
};

export default AboutPage;
