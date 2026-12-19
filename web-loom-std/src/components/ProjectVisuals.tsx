import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/studio';

interface ProjectThumbnailProps {
  project: ProjectItem;
}

export function ProjectThumbnail({ project }: ProjectThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project.thumbnail]);

  return (
    <div className="w-full border border-ink bg-cream overflow-hidden">
      {/* Crisp flat browser top bar */}
      <div className="flex items-center justify-between gap-2 border-b border-ink bg-paper px-2.5 py-1.5">
        <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
          <span className="h-2 w-2 border border-ink bg-accent inline-block" />
          <span className="h-2 w-2 border border-ink bg-cream inline-block" />
          <span className="h-2 w-2 border border-ink bg-cream inline-block" />
        </div>
        <span className="truncate font-mono text-[9.5px] tracking-[0.03em] text-olive">
          {project.domainLabel}
        </span>
        <span className="font-mono text-[9px] uppercase text-stone shrink-0">
          LIVE
        </span>
      </div>

      {/* 16:10 Thumbnail Frame */}
      <div className="relative aspect-[16/10] w-full bg-paper overflow-hidden">
        {!imgFailed ? (
          <img
            src={project.thumbnail}
            alt={`Preview screenshot of ${project.title}`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top block"
          />
        ) : (
          <BrowserFallbackCard projectId={project.id} title={project.title} />
        )}
      </div>
    </div>
  );
}

function BrowserFallbackCard({
  projectId,
  title,
}: {
  projectId: string;
  title: string;
}) {
  switch (projectId) {
    case 'coffee-shop-demo':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-cream p-4">
          <div className="flex items-center justify-between border-b border-stone pb-2">
            <span className="font-display text-[0.95rem] text-ink">Roast House</span>
            <span className="font-mono text-[8.5px] uppercase text-olive">Menu · Order</span>
          </div>
          <div className="grid grid-cols-12 gap-3 my-auto py-2">
            <div className="col-span-7 flex flex-col justify-center">
              <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-olive">
                Small-Batch Pour
              </p>
              <p className="font-display text-[1.15rem] leading-tight text-ink mt-1">
                Morning roast, built to browse fast.
              </p>
              <span className="mt-2 inline-flex w-fit border border-ink bg-ink px-2 py-1 font-mono text-[8px] text-cream uppercase">
                Explore Menu
              </span>
            </div>
            <div className="col-span-5 border border-ink bg-paper p-2 flex flex-col justify-between">
              <div className="h-14 border border-stone bg-accent/60" />
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-4/5 bg-ink/80" />
                <div className="h-1.5 w-1/2 bg-stone" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-stone pt-1.5 font-mono text-[8px] text-olive">
            <span>{title}</span>
            <span>01 / 06</span>
          </div>
        </div>
      );

    case 'event-management-demo':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-paper p-4">
          <div className="flex items-center justify-between border-b border-stone pb-2">
            <span className="font-display text-[0.95rem] text-ink">Atelier Events</span>
            <span className="border border-ink bg-accent px-1.5 py-0.5 font-mono text-[8px] text-ink uppercase">
              Book Date
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            {['01 Weddings', '02 Summits', '03 Galas'].map((label, i) => (
              <div
                key={label}
                className={
                  i === 1
                    ? 'border border-ink bg-ink text-cream p-2.5 flex flex-col justify-between h-24'
                    : 'border border-stone bg-cream text-ink p-2.5 flex flex-col justify-between h-24'
                }
              >
                <span className="font-mono text-[8px] opacity-80">{label.split(' ')[0]}</span>
                <span className="font-sans text-[10px] font-semibold">
                  {label.split(' ')[1]}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-stone pt-1.5 font-mono text-[8px] text-olive">
            <span>Schedule &amp; Inquiry Flow</span>
            <span>{title}</span>
          </div>
        </div>
      );

    case 'fashion-store-demo':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-cream p-4">
          <div className="flex items-center justify-between border-b border-ink pb-1.5">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink font-semibold">
              Archive // SS27
            </span>
            <span className="font-mono text-[8px] text-olive">Lookbook · Bag (0)</span>
          </div>
          <div className="grid grid-cols-4 gap-2 my-auto">
            {['Coat', 'Knit', 'Trouser', 'Tote'].map((piece, idx) => (
              <div key={piece} className="border border-stone bg-paper p-1.5">
                <div
                  className={
                    idx % 2 === 0
                      ? 'h-16 bg-ink/85 mb-1.5'
                      : 'h-16 bg-accent/70 mb-1.5'
                  }
                />
                <p className="font-mono text-[8px] text-ink uppercase">{piece}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-stone pt-1.5 font-mono text-[8px] text-olive">
            <span>Minimal Storefront Grid</span>
            <span>{title}</span>
          </div>
        </div>
      );

    case 'cafe-demo':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-paper p-4">
          <div className="flex items-center justify-between border-b border-stone pb-2">
            <span className="font-display text-[0.95rem] text-ink">Corner Café</span>
            <span className="font-mono text-[8px] uppercase text-olive">Reserve · Menu</span>
          </div>
          <div className="grid grid-cols-12 gap-2.5 my-auto">
            <div className="col-span-6 border border-ink bg-cream p-2">
              <p className="font-mono text-[7.5px] uppercase text-olive mb-1.5">House Menu</p>
              <div className="space-y-1.5 font-mono text-[8.5px] text-ink">
                <div className="flex justify-between border-b border-stone pb-0.5">
                  <span>Espresso Tonic</span>
                  <span>240</span>
                </div>
                <div className="flex justify-between border-b border-stone pb-0.5">
                  <span>Oat Cortado</span>
                  <span>220</span>
                </div>
                <div className="flex justify-between">
                  <span>Cardamom Bun</span>
                  <span>180</span>
                </div>
              </div>
            </div>
            <div className="col-span-6 border border-ink bg-accent/45 p-2 flex flex-col justify-between">
              <p className="font-mono text-[7.5px] uppercase text-ink">Table Booking</p>
              <p className="font-display text-[1rem] leading-tight text-ink">
                Window seats open today.
              </p>
              <span className="inline-flex w-fit border border-ink bg-cream px-2 py-0.5 font-mono text-[8px] text-ink">
                18:30 · 2 guests
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-stone pt-1.5 font-mono text-[8px] text-olive">
            <span>Cozy Story + Booking</span>
            <span>{title}</span>
          </div>
        </div>
      );

    case 'restaurant-demo':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-ink p-4 text-cream">
          <div className="flex items-center justify-between border-b border-stone/50 pb-2">
            <span className="font-display text-[0.95rem] text-cream">Table &amp; Hearth</span>
            <span className="font-mono text-[8px] uppercase text-accent">Dinner · Reserve</span>
          </div>
          <div className="grid grid-cols-12 gap-3 my-auto items-center">
            <div className="col-span-7">
              <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-accent">
                Evening Tasting
              </p>
              <p className="font-display text-[1.15rem] leading-tight text-cream mt-1">
                Seasonal plates served warm.
              </p>
            </div>
            <div className="col-span-5 border border-stone/70 p-2 bg-olive/35">
              <div className="h-12 border border-stone/50 bg-accent/35 mb-1.5" />
              <div className="h-1.5 w-3/4 bg-cream/80 mb-1" />
              <div className="h-1.5 w-1/2 bg-stone" />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-stone/50 pt-1.5 font-mono text-[8px] text-stone">
            <span>Hospitality Showcase</span>
            <span>{title}</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full w-full flex-col justify-between bg-paper p-4">
          <div className="flex items-center justify-between border-b border-ink pb-2">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink font-semibold">
              Maison Note
            </span>
            <span className="font-mono text-[8px] uppercase text-olive">Parfums</span>
          </div>
          <div className="grid grid-cols-3 gap-3 my-auto items-end">
            {['No. 01 Cedar', 'No. 04 Fig', 'No. 09 Vetiver'].map((scent, i) => (
              <div key={scent} className="flex flex-col items-center border border-stone bg-cream p-2">
                <div
                  className={
                    i === 1
                      ? 'w-6 h-12 border border-ink bg-accent mb-2'
                      : 'w-6 h-10 border border-ink bg-paper mb-2'
                  }
                />
                <span className="font-mono text-[7.5px] uppercase text-ink text-center leading-tight">
                  {scent}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-stone pt-1.5 font-mono text-[8px] text-olive">
            <span>Fragrance Catalog</span>
            <span>{title}</span>
          </div>
        </div>
      );
  }
}
