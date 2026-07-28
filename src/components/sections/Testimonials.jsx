import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FiStar } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import { testimonials } from "@/data/testimonials";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Kind Words"
          index="06"
          title="What collaborators & mentors say."
          description="A few sample reflections from peers and mentors — real quotes are being collected as more collaborative work ships."
        />

        <Reveal>
          <Badge tone="neutral" className="mx-auto mb-8 flex w-fit">Sample content for illustration</Badge>
        </Reveal>

        <Reveal delay={0.1}>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".testimonial-pagination" }}
            navigation={{ prevEl: ".testimonial-prev", nextEl: ".testimonial-next" }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1280: { slidesPerView: 3 } }}
            className="!pb-4"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id} className="h-auto pb-2">
                <GlassCard className="flex h-full flex-col p-6 sm:p-7" tilt={false}>
                  <FaQuoteLeft className="mb-4 text-2xl text-[var(--color-accent-violet)]/50" />
                  <p className="flex-1 text-sm leading-relaxed text-current/75">{t.quote}</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-current/10 pt-4">
                    <img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-current/50">{t.role} · {t.org}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <FiStar key={i} className="fill-current text-[var(--color-accent-cyan)]" />
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button className="testimonial-prev glass flex h-10 w-10 items-center justify-center rounded-full" aria-label="Previous testimonial" data-cursor="link">
              ‹
            </button>
            <div className="testimonial-pagination flex items-center gap-2" />
            <button className="testimonial-next glass flex h-10 w-10 items-center justify-center rounded-full" aria-label="Next testimonial" data-cursor="link">
              ›
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
