import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { m, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Check, MessageCircle, ShieldCheck, Video } from 'lucide-react';
import {
  Badge,
  Card,
  Container,
  Eyebrow,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { FaqList } from '@/components/shared/FaqList';
import { HeroCanvas } from '@/features/hero3d/HeroCanvas';
import { Reveal } from '@/components/shared/Reveal';
import { ResourceCard } from '@/components/shared/ResourceCard';
import { EmergencyNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import {
  homeFaqs,
  notOffered,
  offers,
  promises,
  whySupport,
} from '@/data/content/siteContent';
import { featuredResources, resourceCategories, resources } from '@/data/content/resources';

function BotanicalStem({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 220 96"
      className="mt-7 h-20 w-48 text-sage-deep/75"
      fill="none"
    >
      {reduceMotion ? (
        <>
          <path
            d="M12 76C68 72 118 46 184 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M72 62C68 38 86 22 110 24C106 46 92 60 72 62Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M128 42C140 22 162 18 178 28C164 46 144 50 128 42Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M104 52C116 68 136 74 156 66C142 50 122 46 104 52Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </>
      ) : (
        <>
          <m.path
            d="M12 76C68 72 118 46 184 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0.2 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
          />
          <m.path
            d="M72 62C68 38 86 22 110 24C106 46 92 60 72 62Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0.3 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
          />
          <m.path
            d="M128 42C140 22 162 18 178 28C164 46 144 50 128 42Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0.3 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
          />
          <m.path
            d="M104 52C116 68 136 74 156 66C142 50 122 46 104 52Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0.3 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
          />
        </>
      )}
    </svg>
  );
}

export function HomePage() {
  useDocumentTitle('A space where you can feel heard');
  const [leadReason, ...otherReasons] = whySupport;
  const heroRef = useRef<HTMLElement>(null);
  const purposeRef = useRef<HTMLElement>(null);

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroVisualY = useTransform(heroProgress, [0, 1], [0, 28]);

  const { scrollYProgress: purposeProgress } = useScroll({
    target: purposeRef,
    offset: ['start end', 'end start'],
  });
  const rippleScale = useTransform(purposeProgress, [0, 0.5, 1], [0.94, 1.03, 1.08]);

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section ref={heroRef} className="surface-wash relative overflow-hidden">
        <div aria-hidden="true" className="surface-grain pointer-events-none absolute inset-0" />
        <Container className="relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-22">
          <div>
            <Eyebrow>Emotional and mental wellness support</Eyebrow>
            <h1 className="mt-5">A space where you can feel&nbsp;heard.</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg">
              Sometimes, all we need is a quiet moment to put our thoughts into words. MindCare is
              here to make room for that conversation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/contact" className={buttonClasses('primary', 'lg', 'group')}>
                <span>Get in Touch</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-fast group-hover:translate-x-0.5"
                />
              </Link>
              <Link to="/services" className={buttonClasses('secondary', 'lg')}>
                See how support works
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Badge tone="sage">
                <MessageCircle aria-hidden="true" className="size-3.5" />
                WhatsApp &amp; Google Meet
              </Badge>
              <Badge tone="sand">
                <ShieldCheck aria-hidden="true" className="size-3.5" />
                Non-clinical support
              </Badge>
              <Badge tone="neutral">
                <Video aria-hidden="true" className="size-3.5" />
                Online conversations
              </Badge>
            </div>
          </div>

          <m.div
            style={reduceMotion ? undefined : { y: heroVisualY }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[3rem] bg-sand/20 blur-2xl"
            />
            <div className="hero-arch relative h-[380px] overflow-hidden border border-border/80 bg-paper/60 shadow-soft sm:h-[490px] lg:h-[600px]">
              <HeroCanvas className="h-full w-full" />
              <div className="absolute right-4 bottom-4 left-4 rounded-card border border-border/90 bg-paper/92 p-4 shadow-soft backdrop-blur-md sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[18.5rem]">
                <p className="text-xs font-semibold tracking-wide text-sage-deep uppercase">
                  A quiet place to start
                </p>
                <p className="mt-1.5 text-sm leading-snug text-ink/85">
                  No diagnosis. No pressure. Just a conversation, when you&apos;re ready.
                </p>
              </div>
            </div>
          </m.div>
        </Container>
      </section>

      {/* ---------------------------------------------------------- Introduction */}
      <Section tone="paper" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <Eyebrow>You are welcome here</Eyebrow>
                <h2 className="mt-4">Your feelings deserve a space.</h2>
                <div className="mt-7 border-l-2 border-sand pl-5">
                  <p className="font-display text-xl leading-relaxed text-forest sm:text-2xl">
                    At MindCare, we believe that not everyone who reaches out is looking for a
                    diagnosis. Sometimes, we simply need someone who listens.
                  </p>
                </div>
                <BotanicalStem reduceMotion={reduceMotion} />
              </div>
              <div className="prose-mindcare space-y-4 text-base leading-relaxed text-ink/85 sm:text-lg">
                <p>
                  Emotional wellness support is a calm, non-clinical place to talk about how you are
                  feeling and what is happening in your life. It is not about labelling you or
                  deciding what is “wrong”.
                </p>
                <p>
                  We understand support as a conversation: someone who listens carefully, helps you
                  put words to your experience, and offers quiet encouragement. Sometimes that is
                  all we need to feel a little less alone.
                </p>
                <p>
                  We are clear about our boundaries. MindCare is not a therapy, diagnosis or crisis
                  service. When clinical support is what you need, we will say so honestly and
                  encourage you to seek it.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* -------------------------------------------------- Why support section */}
      <Section tone="cream" id="why-support">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal variant="rise" once>
                <SectionHeading
                  eyebrow="Why it can help"
                  title="Why consider emotional wellness support?"
                  description="There is no single reason to reach out. These are some of the things people hope to find, and what we try to make room for."
                />
                <div className="mt-7 rounded-card border border-sand/60 bg-sand-light/45 p-5">
                  <p className="text-sm leading-relaxed text-ink/85">
                    You do not need to be in crisis to deserve support. Everyday stress, change and
                    uncertainty are valid reasons to want a space of your own.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="space-y-6">
              {leadReason ? (
                <Reveal variant="rise" once>
                  <article className="relative overflow-hidden rounded-panel bg-forest p-6 text-paper shadow-soft sm:p-8">
                    <div
                      aria-hidden="true"
                      className="absolute -top-16 -right-12 size-52 rounded-full bg-sage/20"
                    />
                    <div className="relative">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex size-11 items-center justify-center rounded-full bg-paper/12 text-sand">
                          <leadReason.icon aria-hidden="true" className="size-5" />
                        </span>
                        <span className="font-display text-2xl text-paper/75">01</span>
                      </div>
                      <h3 className="mt-5 max-w-md text-2xl text-paper sm:text-3xl">
                        {leadReason.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/85 sm:text-base">
                        {leadReason.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ) : null}

              <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {otherReasons.map((reason, index) => (
                  <li
                    key={reason.title}
                    className="border-b border-border/80 py-5 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                  >
                    <Reveal variant="rise" once delay={Math.min(index * 0.04, 0.24)}>
                      <div className="flex gap-3.5">
                        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-semibold tabular-nums text-paper">
                          {String(index + 2).padStart(2, '0')}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <reason.icon
                              aria-hidden="true"
                              className="size-4 shrink-0 text-sage-deep"
                            />
                            <h3 className="text-lg leading-snug">{reason.title}</h3>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">
                            {reason.body}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- Purpose */}
      <section
        ref={purposeRef}
        className="surface-forest relative overflow-hidden bg-forest py-18 text-paper sm:py-24"
      >
        <m.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { scale: rippleScale }}
          className="pointer-events-none absolute -top-28 right-[-8%] size-[28rem] rounded-full border border-paper/12"
        />
        <m.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { scale: rippleScale }}
          className="pointer-events-none absolute -top-16 right-[-3%] size-[20rem] rounded-full border border-sand/18"
        />
        <m.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { scale: rippleScale }}
          className="pointer-events-none absolute -bottom-32 left-[-6%] size-[22rem] rounded-full border border-paper/12"
        />
        <Container className="relative">
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
              <div>
                <Eyebrow tone="forest">Our purpose</Eyebrow>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/80">
                  The reason MindCare exists, in our own words.
                </p>
              </div>
              <blockquote>
                <p className="font-display text-3xl leading-[1.28] text-paper sm:text-4xl lg:text-[2.85rem]">
                  To create a safe, compassionate, and judgment-free space where individuals can
                  express their feelings, understand their emotions, overcome life’s challenges, and
                  develop healthier ways of thinking, coping, and living.
                </p>
                <footer className="mt-6 flex items-center gap-3 text-sm text-paper/80">
                  <span aria-hidden="true" className="h-px w-10 bg-sand/80" />
                  MindCare’s purpose
                </footer>
              </blockquote>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Promises */}
      <Section tone="paper">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal variant="rise" once>
                <SectionHeading
                  eyebrow="Our promise to you"
                  title="We may not have all the answers."
                  description="But we believe everyone deserves to be heard, respected, and supported. These commitments guide how we show up in every conversation."
                />
                <div className="mt-8 rounded-panel border border-sage/30 bg-sage-light/60 p-6 sm:p-7">
                  <p className="font-display text-2xl leading-relaxed text-forest">
                    We will listen, be honest about what we can offer, and never pretend to be
                    something we are not.
                  </p>
                  <p className="mt-4 text-xs font-semibold tracking-wider text-sage-deep uppercase">
                    MindCare’s commitment
                  </p>
                </div>
              </Reveal>
            </div>

            <ol className="divide-y divide-border/80 self-center border-y border-border/80">
              {promises.map((promise, index) => (
                <li key={promise} className="py-4">
                  <Reveal variant="rise" once delay={Math.min(index * 0.04, 0.24)}>
                    <div className="flex items-start gap-3.5 text-sm text-ink/85 sm:text-base">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                        <Check aria-hidden="true" className="size-3.5" />
                      </span>
                      <span className="flex-1">{promise}</span>
                      <span
                        aria-hidden="true"
                        className="text-xs font-medium tabular-nums text-muted"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* --------------------------------------------------------------- Offers */}
      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <SectionHeading
              eyebrow="Clear boundaries"
              title="What we offer, and what we do not."
              description="Honesty is part of care. Knowing what to expect helps you decide whether MindCare is the right kind of support for you."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <Card tone="sage" padding="lg" className="h-full">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl">MindCare aims to offer</h3>
                  <Badge tone="sage">Support</Badge>
                </div>
                <ul className="mt-5 space-y-4">
                  {offers.map((offer) => (
                    <li key={offer.title} className="flex gap-3.5">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-paper/85 text-forest">
                        <offer.icon aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-forest">{offer.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink/80">{offer.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card padding="lg" className="h-full border-sand/85 bg-paper">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl">MindCare does not offer</h3>
                  <Badge tone="warning">Please note</Badge>
                </div>
                <ul className="mt-5 space-y-4">
                  {notOffered.map((item) => (
                    <li key={item.title} className="flex gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-danger/70"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-control border border-sand/60 bg-sand-light/40 px-4 py-3 text-xs leading-relaxed text-ink/80">
                  Non-clinical emotional wellness support is not a substitute for professional mental
                  healthcare. If you are unsure what kind of support you need, please ask us: we
                  will be honest.
                </p>
              </Card>
            </div>

            <div className="mt-6">
              <EmergencyNotice />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- Resources */}
      <Section tone="paper">
        <Container>
          <Reveal variant="rise" once>
            <SectionHeading
              eyebrow="Self-care resources"
              title="A little room for self-care."
              description="Short, quiet reads and activities you can explore at your own pace. These are sample educational resources, not clinical advice."
              action={
                <Link to="/resources" className={buttonClasses('secondary', 'md')}>
                  Browse all resources
                </Link>
              }
            />

            <nav
              aria-label="Browse resources by category"
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-y border-border/80 py-4 text-sm"
            >
              <span className="text-muted">Browse by category</span>
              {resourceCategories.map((category) => {
                const count = resources.filter((item) => item.category === category.id).length;
                return (
                  <Link
                    key={category.id}
                    to={`/resources?category=${category.id}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-control px-2.5 py-1 font-medium text-forest transition-colors hover:bg-sage-light/60 hover:underline hover:underline-offset-4"
                  >
                    <span>{category.label}</span>
                    <span className="text-xs text-muted">({count})</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredResources.map((resource) => (
                <ResourceCard key={resource.slug} resource={resource} />
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ------------------------------------------------------------------ FAQ */}
      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionHeading
                  eyebrow="Questions"
                  title="A few things people ask first."
                  description="If your question is not here, you are welcome to ask us directly. There is no wrong first question."
                />
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link to="/faq" className={buttonClasses('secondary', 'md')}>
                    Read all FAQs
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-forest underline underline-offset-4"
                  >
                    Ask us a question
                  </Link>
                </div>
              </div>
              <FaqList items={homeFaqs} />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ Final CTA */}
      <section className="surface-forest relative overflow-hidden bg-forest-deep text-paper">
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="block h-7 w-full text-cream sm:h-10"
        >
          <path
            d="M0 0H1440V14C1120 46 320 46 0 14V0Z"
            fill="currentColor"
          />
        </svg>
        <Container className="py-14 sm:py-18 lg:py-22">
          <Reveal variant="rise" once>
            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <Eyebrow tone="forest">You are not alone</Eyebrow>
                <h2 className="mt-4 max-w-2xl text-3xl leading-[1.12] text-paper sm:text-4xl lg:text-[3rem]">
                  You don’t have to figure everything out alone.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/80">
                  Taking a moment to reach out can be a meaningful first step. You can simply say
                  hello, ask a question, or tell us that you are not sure where to begin.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                <Link
                  to="/contact"
                  className={buttonClasses('secondary', 'lg', 'focus-on-dark justify-center bg-paper')}
                >
                  Talk to Us
                </Link>
                <Link
                  to="/book"
                  className={buttonClasses(
                    'ghost',
                    'lg',
                    'focus-on-dark justify-center border border-paper/30 text-paper hover:bg-paper/10',
                  )}
                >
                  Request an introductory conversation
                </Link>
              </div>
            </div>
            <p className="mt-10 max-w-3xl border-t border-paper/15 pt-5 text-xs leading-relaxed text-paper/75">
              This is a review prototype. Contact details are placeholders until confirmed by the
              client, and no message, meeting link, appointment or payment is created by this
              website.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
