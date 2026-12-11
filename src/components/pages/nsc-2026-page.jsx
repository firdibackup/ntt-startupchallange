import Image from "next/image";
import Link from "next/link";
import InitialPage from "@/components/pages/initial-page";
import Hero from "@/components/hero";
import { HeroContent2026 } from "@/components/nsc-2026/hero-content";
import { HistorySection2026 } from "@/components/nsc-2026/history-section";
import { Top3FinalistsSection2026 } from "@/components/nsc-2026/top-3-finalists-section";
import { FeedbackSection2026 } from "@/components/nsc-2026/feedback-section";
import { PersonCarouselSection2026 } from "@/components/nsc-2026/person-carousel-section";
import { InfoSessionSection2026 } from "@/components/nsc-2026/info-session-section";
import SpeaksSection from "@/components/section-speaks";
import {
  SPEAKERS_JUDGES_CONTENT,
  SPEAKER_JUDGES_CONTENT_2026,
} from "@/constant/speaks-content";
import { NewsSection } from "@/components/news-section";
import { ListSection } from "@/components/modules/list-section";
import { PARTNER_CONTENT_2026 } from "@/constant/finalist-content";
import { TOP_STARTUPS_10_2026 } from "@/constant/top-startup";
import SectionCoverLink from "@/components/section-cover-link";
import { PastSpeakersJudgesDialog } from "@/components/nsc-2026/past-speakers-judges-dialog";
import { VenuePartner } from "@/components/nsc-2026/venue-partner";

export function Nsc2026PageContent() {
  return (
    <InitialPage>
      <Hero
        videoUrl={"/bg-video-2026.webm"}
        classNameContainer={"min-h-screen pb-8"}
        className={"flex-col flex items-center justify-between"}
      >
        <HeroContent2026 />
      </Hero>
      <Top3FinalistsSection2026 />
      <ListSection
        title={"Top 10 Finalists of NTT Startup Challenge 2026"}
        items={TOP_STARTUPS_10_2026}
        imageClassName="h-auto w-[150px] md:w-[200px]"
        is2026
      />
      <section className="container mx-auto px-4 pt-12">
        <Link
          href="/top-20-startup-of-ntt-challange/2026"
          aria-label="View the Top 20 Startups of NTT Startup Challenge 2026"
          className="block rounded-2xl transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-ntt-200"
        >
          <Image
            src="/cover-startup-20-2026.webp"
            alt="Top 20 Startups of NTT Startup Challenge 2026"
            width={1000}
            height={1000}
            className="mx-auto h-auto w-[94.4%] max-w-[52.85rem]"
          />
        </Link>
        <Link
          href="/top-50-startup-of-ntt-challange/2026"
          aria-label="View the Top 50 Finalists of NTT Startup Challenge 2026"
          className="block rounded-2xl transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-ntt-200"
        >
          <Image
            src="/cover-startup-50-2026.webp"
            alt="Top 50 Finalists of NTT Startup Challenge 2026"
            width={1000}
            height={1000}
            className="mx-auto h-auto w-full max-w-4xl"
          />
        </Link>
      </section>
      <section
        aria-labelledby="milestones-title"
        className="container mx-auto px-4 pt-16 pb-8 text-white"
      >
        <h2
          id="milestones-title"
          className="mb-8 text-center text-3xl font-bold leading-tight md:text-4xl"
        >
          <span className="text-blue-ntt-200 italic">10 Years</span> Anniversary
          <span className="mt-3 block">Milestones from 2016 to 2026</span>
        </h2>
        <div
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-blue-ntt-200"
          tabIndex={0}
          role="region"
          aria-label="Anniversary timeline; scroll horizontally on smaller screens"
        >
          <Image
            src="/milestones-2016-2026.webp"
            alt="NTT Startup Challenge milestones: program launch in 2016; 350 participants in Indonesia in 2017; 1,050 in Indonesia, Malaysia and Vietnam in 2018; 400 in India and 600 in Indonesia in 2019; 900 at the online SEA challenge in 2020; 700 in Indonesia in 2024; 1,200 in 2025; and 1,700 in 2026."
            width={2400}
            height={720}
            className="h-auto w-full min-w-[960px]"
            unoptimized
          />
        </div>
      </section>
      <HistorySection2026 />
      <FeedbackSection2026 />
      <PersonCarouselSection2026
        title="Meet the Speakers & Judges of 2026"
        items={SPEAKER_JUDGES_CONTENT_2026}
      />
      {/* <PersonCarouselSection2026
        title="Past Speakers And Judges"
        items={SPEAKERS_JUDGES_CONTENT}
      /> */}
      <PastSpeakersJudgesDialog />
      <InfoSessionSection2026 />
   
      <ListSection
        title={"Partners & Community Partners"}
        items={PARTNER_CONTENT_2026}
        partnerLayout
        pathImg={"community-partner/2026"}
        is2026
      />
      <VenuePartner />
      <SpeaksSection is2026={true} />
      <NewsSection is2026 />
      <SectionCoverLink
        title={"Watch The NTT Startup Challenge 2026 Final Day Recap"}
        subtitle={"VIDEO RECAP"}
        videoUrl={"https://www.youtube.com/embed/oOmNWW0HlVA"}
        is2026
      />
    </InitialPage>
  );
}
