import { useEffect, useState } from "react";
import Layout from "./component/Layout";
import Loader from "./component/Loader";
import NetworkHero from "./component/NetworkHero";
import Hero from "./component/Hero";
import About from "./component/About";
import Work from "./component/Work";
import CompanyMarquee from "./component/CompanyMarquee";
import Analytics from "./component/Analytics";
import Career from "./component/Career";
import Services from "./component/Services";
import Company from "./component/Company";
import ContactSection from "./component/ContactSection";
import Reveal from "./component/Reveal";
import CaseStudy from "./component/CaseStudy";
import { tools } from "./data/content";
import { cases } from "./data/cases";

function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const [loaderKey, setLoaderKey] = useState(0);

  const done = () => {
    setShowLoader(false);
    window.dispatchEvent(new Event("loader-done"));
  };

  useEffect(() => {
    const replay = () => {
      window.scrollTo(0, 0);
      setShowLoader(true);
      setLoaderKey((k) => k + 1);
    };
    window.addEventListener("replay-loader", replay);
    return () => window.removeEventListener("replay-loader", replay);
  }, []);

  return (
    <>
      {showLoader && <Loader key={loaderKey} onDone={done} />}
      <Layout>
      <NetworkHero />
      <Reveal><Hero /></Reveal>
      <Reveal><About /></Reveal>
      <Services />
      <Reveal><Work /></Reveal>
      <Reveal>
        <section className="border-y border-white/10 py-12">
          <p className="mb-6 text-center text-sm text-white/50">Tools i know how to use</p>
          <CompanyMarquee companies={tools} />
        </section>
      </Reveal>
      <Reveal><Career /></Reveal>
      <Reveal><Company /></Reveal>
      <Reveal><Analytics /></Reveal>
      <Reveal><ContactSection /></Reveal>
    </Layout>
    </>
  );
}

export default function App() {
  const slug = window.location.pathname.match(/^\/work\/([\w-]+)\/?$/)?.[1];
  const study = cases.find((c) => c.slug === slug);

  // Coming back from a case study to /#work
  useEffect(() => {
    if (!study && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, [study]);

  return study ? <CaseStudy study={study} /> : <Home />;
}