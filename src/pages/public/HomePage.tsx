import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  Badge,
  Card,
  Container,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { FaqList } from '@/components/shared/FaqList';
import { HeroArtwork } from '@/components/shared/HeroArtwork';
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
import { featuredResources, resourceCategories } from '@/data/content/resources';

const trustPoints = [
  { icon: MessageCircle, label: 'Online conversations' },
  { icon: Video, label: 'WhatsApp & Google Meet' },
  { icon: ShieldCheck, label: 'Non-clinical support' },
] as const;

export function HomePage() {
  useDocumentTitle('A space where you can feel heard');
  const [leadReason, ...otherReasons] = whySupport;

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="surface-wash relative overflow-hidden">
        <Container className="relative grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="animate-fade">
            <p className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold tracking-[0.22em] text-sage-deep uppercase">
              <span aria-hidden="true" className="h-px w-7 bg-sage/70" />
              Emotional &amp; mental wellness support
            </p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.02] sm:text-[3.7rem] lg:text-[4.35rem]">
              A space where you can feel&nbsp;heard.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
              Sometimes, all we need is a little space to pause, express ourselves, and feel
              understood. MindCare is here to make room for those conversations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/contact" className={buttonClasses('primary', 'lg')}>
                Get in Touch
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/services" className={buttonClasses('secondary', 'lg')}>
                Explore Our Support
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-forest/10 pt-6">
              {trustPoints.map((point) => (
                <li key={point.label} className="flex items-center gap-2 text-sm text-ink/75">
                  <point.icon aria-hidden="true" className="size-4 text-sage-deep" />
                  {point.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-sand/15 blur-2xl" />
            <div className="hero-arch overflow-hidden border border-border/70 bg-paper/50 shadow-lift">
              <HeroArtwork className="h-auto w-full" />
            </div>
            <div className="absolute -bottom-5 left-3 right-3 rounded-card border border-border bg-paper/95 p-4 shadow-lift backdrop-blur sm:left-6 sm:right-auto sm:max-w-[15.5rem]">
              <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-muted uppercase">
                A gentle place to start
              </p>
              <p className="mt-1.5 text-sm leading-snug text-ink/80">
                No diagnosis. No pressure. Just a conversation, at your pace.
              </p>
            </div>
            <div className="absolute top-6 -right-2 hidden rounded-full border border-border bg-paper/95 px-3.5 py-2 text-xs font-medium text-forest shadow-soft sm:block">
              Online · at your pace
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------------- Introduction */}
      <Section tone="paper" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-sage-deep uppercase">
                You are welcome here
              </p>
              <h2 className="mt-4 text-3xl leading-[1.1] sm:text-4xl lg:text-[2.9rem]">
                Your feelings deserve a space.
              </h2>
              <div className="mt-7 border-l-2 border-sand pl-5">
                <p className="font-display text-xl leading-relaxed text-forest sm:text-2xl">
                  “Not everyone who reaches out is looking for a diagnosis. Sometimes, we simply
                  need someone who listens.”
                </p>
              </div>
            </div>
            <div className="prose-mindcare space-y-4 text-base leading-relaxed text-ink/80 sm:text-lg">
              <p>
                Emotional wellness support is a calm, non-clinical space to talk about how you are
                feeling and what is happening in your life. It is not about labelling you or
                deciding what is “wrong”.
              </p>
              <p>
                At MindCare, we understand support as a conversation: someone who listens carefully,
                helps you put words to your experience, and offers gentle encouragement. Sometimes
                that is all we need to feel a little less alone.
              </p>
              <p>
                We are clear about our boundaries. MindCare is not a therapy, diagnosis or crisis
                service. When clinical support is what you need, we will say so honestly and
                encourage you to seek it.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* -------------------------------------------------- Why support section */}
      <Section tone="cream" id="why-support">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Why it can help"
                title="Why consider emotional wellness support?"
                description="There is no single reason to reach out. These are some of the things people hope to find — and what we try to make room for."
              />
              <div className="mt-7 rounded-card border border-sand/60 bg-sand-light/45 p-5">
                <p className="text-sm leading-relaxed text-ink/80">
                  You do not need to be in crisis to deserve support. Everyday stress, change and
                  uncertainty are valid reasons to want a space of your own.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {leadReason ? (
                <article className="relative overflow-hidden rounded-panel bg-forest p-6 text-paper sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-12 size-52 rounded-full bg-sage/20"
                  />
                  <div className="relative">
                    <span className="flex size-11 items-center justify-center rounded-full bg-paper/10 text-sand">
                      <leadReason.icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="mt-5 max-w-md text-2xl text-paper sm:text-3xl">
                      {leadReason.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/75 sm:text-base">
                      {leadReason.body}
                    </p>
                  </div>
                </article>
              ) : null}

              <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {otherReasons.map((reason) => (
                  <li
                    key={reason.title}
                    className="flex gap-4 border-b border-border/80 py-5 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                  >
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-paper text-sage-deep shadow-soft">
                      <reason.icon aria-hidden="true" className="size-4" />
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug">{reason.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{reason.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- Purpose */}
      <section className="surface-forest relative overflow-hidden bg-forest py-16 text-paper sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-[-10%] size-[28rem] rounded-full border border-paper/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 left-[-6%] size-[22rem] rounded-full border border-paper/10"
        />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-sand uppercase">
                Our purpose
              </p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
                The reason MindCare exists, in the client’s own words.
              </p>
            </div>
            <blockquote>
              <p className="font-display text-3xl leading-[1.28] text-paper sm:text-4xl lg:text-[2.85rem]">
                To create a safe, compassionate, and judgment-free space where individuals can
                express their feelings, understand their emotions, overcome life’s challenges, and
                develop healthier ways of thinking, coping, and living.
              </p>
              <footer className="mt-6 flex items-center gap-3 text-sm text-paper/60">
                <span aria-hidden="true" className="h-px w-10 bg-sand/70" />
                MindCare’s purpose
              </footer>
            </blockquote>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Promises */}
      <Section tone="paper">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Our promise to you"
                title="We may not have all the answers."
                description="But we believe everyone deserves to be heard, respected, and supported. These commitments guide how we show up in every conversation."
              />
              <div className="mt-8 rounded-panel border border-sage/30 bg-sage-light/55 p-6 sm:p-7">
                <p className="font-display text-2xl leading-relaxed text-forest">
                  “We will listen, be honest about what we can offer, and never pretend to be
                  something we are not.”
                </p>
              </div>
            </div>

            <ul className="grid gap-3 self-center">
              {promises.map((promise) => (
                <li
                  key={promise}
                  className="flex items-start gap-3 rounded-control border border-border/80 bg-cream/40 px-4 py-3.5 text-sm text-ink/85"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-forest text-paper">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  {promise}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* --------------------------------------------------------------- Offers */}
      <Section tone="cream">
        <Container>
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
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-paper/80 text-forest">
                      <offer.icon aria-hidden="true" className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-forest">{offer.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink/75">{offer.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            <Card padding="lg" className="h-full border-sand/80 bg-paper">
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
              <p className="mt-6 rounded-control border border-sand/60 bg-sand-light/40 px-4 py-3 text-xs leading-relaxed text-ink/75">
                Non-clinical emotional wellness support is not a substitute for professional mental
                healthcare. If you are unsure what kind of support you need, please ask us — we will
                be honest.
              </p>
            </Card>
          </div>

          <div className="mt-6">
            <EmergencyNotice />
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- Resources */}
      <Section tone="paper">
        <Container>
          <SectionHeading
            eyebrow="Self-care resources"
            title="A little space for self-care."
            description="Short, gentle reads and activities you can explore at your own pace. These are sample educational resources, not clinical advice."
            action={
              <Link to="/resources" className={buttonClasses('secondary', 'md')}>
                Browse all resources
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            }
          />

          <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {resourceCategories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/resources?category=${category.id}`}
                  className="group flex h-full flex-col rounded-card border border-border bg-cream/45 p-5 transition-colors hover:border-sage/60 hover:bg-sage-light/40"
                >
                  <span className="font-display text-2xl text-forest">{category.label}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">
                    {category.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sage-deep">
                    Explore
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredResources.map((resource) => (
              <ResourceCard key={resource.slug} resource={resource} />
            ))}
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------------ FAQ */}
      <Section tone="cream">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Questions"
                title="A few things people ask first."
                description="If your question is not here, you are welcome to ask us directly. There is no wrong first question."
              />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/faq" className={buttonClasses('secondary', 'md')}>
                  Read all FAQs
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  to="/contact"
                  className="text-sm font-medium text-forest underline underline-offset-4"
                >
                  Ask us a question
                </Link>
              </div>
            </div>
            <FaqList items={homeFaqs} />
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ Final CTA */}
      <section className="surface-forest bg-forest-deep py-16 text-paper sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-sand uppercase">
                You are not alone
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl leading-[1.12] text-paper sm:text-4xl lg:text-[3rem]">
                You don’t have to figure everything out alone.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/70">
                Taking a moment to reach out can be a meaningful first step. You can simply say
                hello, ask a question, or tell us that you are not sure where to begin.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Link
                to="/contact"
                className={buttonClasses('secondary', 'lg', 'justify-center bg-paper')}
              >
                Talk to Us
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                to="/book"
                className={buttonClasses(
                  'ghost',
                  'lg',
                  'justify-center border border-paper/25 text-paper hover:bg-paper/10',
                )}
              >
                Request an introductory conversation
              </Link>
            </div>
          </div>
          <p className="mt-10 max-w-3xl border-t border-paper/12 pt-5 text-xs leading-relaxed text-paper/50">
            This is a review prototype. Contact details are placeholders until confirmed by the
            client, and no message, meeting link, appointment or payment is created by this website.
          </p>
        </Container>
      </section>
    </>
  );
}
