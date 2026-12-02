"use client";

import React, { useEffect, useState } from "react";
import { CldImage } from "next-cloudinary";
import HeadingText from "@/components/heading-text";
import GalleryLightbox from "@/components/gallery-lightbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { nameToSlug } from "@/utils/name-to-slug";

export default function GalleryGrid({
  title,
  groups,
  galleryImages,
  errorMessage,
}) {
  const [activeFolder, setActiveFolder] = useState(groups?.[0]?.folder);

  // Tab deep link, e.g. /gallery/2026#info-session-vietnam
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const match = groups?.find(({ folder }) => nameToSlug(folder) === hash);
    if (match) setActiveFolder(match.folder);
  }, [groups]);

  const selectFolder = (folder) => {
    setActiveFolder(folder);
    window.history.replaceState(null, "", `#${nameToSlug(folder)}`);
  };

  if (groups) {
    return (
      <Tabs value={activeFolder} onValueChange={selectFolder} className="gap-0">
        <section className="px-4 pt-28 sm:pt-36">
          <div className="mx-auto max-w-6xl text-center">
            <HeadingText text={title} />
            <TabsList aria-label="Gallery folders" className="mt-8 grid h-auto w-full grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-4">
              {groups.map(({ folder }) => (
                <TabsTrigger key={folder} value={folder} className="min-h-11 px-4 py-3">{folder}</TabsTrigger>
              ))}
            </TabsList>
          </div>
        </section>
        {groups.map(({ folder, images, errorMessage }) => (
          <TabsContent key={folder} value={folder}>
            <GalleryAlbum galleryImages={images} errorMessage={errorMessage} />
          </TabsContent>
        ))}
      </Tabs>
    );
  }
  return <GalleryAlbum title={title} galleryImages={galleryImages} errorMessage={errorMessage} />;
}

function GalleryAlbum({ title, galleryImages, errorMessage }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      {title ? (
        <section className="px-4 pt-28 pb-12 sm:pt-36">
          <div className="mx-auto max-w-5xl text-center">
            <HeadingText text={title} />
          </div>
        </section>
      ) : null}

      <section className={title ? "px-4 pb-24" : "px-4 pt-10 pb-24"}>
        <div className="mx-auto max-w-6xl">
          {errorMessage ? (
            <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-50">
              {errorMessage}
            </div>
          ) : !galleryImages || galleryImages.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-muted-foreground">
              Belum ada dokumentasi yang tersedia. Silakan cek kembali nanti.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image, index) => (
                <figure
                  key={image.id}
                  className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-2 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.75)]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View ${image.alt} fullscreen`}
                    className="relative block h-64 w-full cursor-zoom-in overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-ntt-200 sm:h-80"
                  >
                    <CldImage
                      src={image.publicId}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      crop="fill"
                      gravity="auto"
                      format="auto"
                      quality="auto"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority={index < 3}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </button>
                </figure>
              ))}
            </div>
          )}
          {galleryImages?.length ? (
            <GalleryLightbox
              images={galleryImages}
              activeIndex={activeIndex}
              onIndexChange={setActiveIndex}
            />
          ) : null}
        </div>
      </section>
    </>
  );
}
