import { CSSProperties, JSX, useEffect, useRef, useState, useSyncExternalStore } from 'react';

import Image, { StaticImageData } from 'next/image';

import { Facebook, GitHub, Instagram, LinkedIn, X } from '@mui/icons-material';
import { Dialog } from '@mui/material';

import {
  ameerKhalafMrWebP,
  deejay960x960WebP,
  denmarkWebP,
  dustinWebP,
  saraJavanWebP,
  sylviaEspina250x250WebP,
  tinaRaftopoulosMrWebP,
} from '@/assets/images/webp';
import ProjectRoleModal from '@/components/ProjectRoleModal';
import TeamMembersModal from '@/components/TeamMembersModal';
import ViewMyWorkButton from '@/components/ViewMyWorkButton';
import executeTitleTypeAnimation from '@/components/WelcomeScreen/executeTitleTypeAnimation';
import { contacts } from '@/data';
import { personVanessaFaithAbordo } from '@/data/persons';
import adally from '@/data/projects/adally';
import clinictocloud from '@/data/projects/clinictocloud';
import databased from '@/data/projects/databased';
import dejablog from '@/data/projects/dejablog';
import helpbert from '@/data/projects/helpbert';
import medirecords from '@/data/projects/medirecords';
import meegle from '@/data/projects/meegle';
import monitoring from '@/data/projects/monitoring';
import performativ from '@/data/projects/performativ';
import { IProject } from '@/interfaces';

import {
  AnimatePresence,
  MotionValue,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { useTheme } from 'next-themes';

import s from './ScrollStory.module.css';

interface Feature {
  project: IProject;
  photo: StaticImageData | string;
  summary: string;
  tint: [light: string, dark: string];
  /** Portion of the screenshot to show, to crop out the original browser chrome. */
  crop: { ratio: string; shift: string };
}

const features: Feature[] = [
  {
    project: medirecords,
    photo: medirecords.photos[0].webP,
    summary:
      'Cloud practice and patient management for Australian healthcare. I work on its core frontend architecture.',
    tint: ['#dcefe3', '#0c2b22'],
    crop: { ratio: '3022 / 1654', shift: '0' },
  },
  {
    project: performativ,
    photo: performativ.photos[0].webP,
    summary: 'Wealth management software for financial institutions. I led the front end.',
    tint: ['#e3e2f8', '#1c1a3b'],
    crop: { ratio: '2000 / 1012', shift: '-6.8%' },
  },
  {
    project: clinictocloud,
    photo: clinictocloud.photos[0].webP,
    summary: 'Practice management for medical clinics. I built its document editor.',
    tint: ['#d6ebf7', '#06283a'],
    crop: { ratio: '1920 / 968', shift: '-7.4%' },
  },
  {
    project: adally,
    photo: adally.photos[1].webP,
    summary: 'Scans websites for accessibility problems. I designed the system end to end.',
    tint: ['#dce3f6', '#101c42'],
    crop: { ratio: '2000 / 1033', shift: '0' },
  },
];

const moreWork: IProject[] = [databased, meegle, monitoring, helpbert, dejablog];

const statement =
  'I build scalable web applications and design systems that accelerate how teams ship, combining strong collaboration with AI orchestration to multiply their output.';

// Verbatim excerpts from the existing testimonials.
const quotes = [
  {
    text: 'He consistently took ownership of complex work, mentored others, and raised the overall engineering standard of the team.',
    name: 'Ameer Khalaf',
    role: 'Frontend Tech Lead, Medirecords',
    photo: ameerKhalafMrWebP,
  },
  {
    text: 'He is a great contribution to the team, great to work with and a great developer.',
    name: 'Tina Raftopoulos',
    role: 'Product Owner, Medirecords',
    photo: tinaRaftopoulosMrWebP,
  },
  {
    text: "He's very knowledgeable and always ready to help every member of the team.",
    name: 'Sylvia Espiña',
    role: 'Software Quality Assurance Analyst, Medirecords',
    photo: sylviaEspina250x250WebP,
  },
  {
    text: 'He always takes his time to listen to ideas and requirements and help to come up with a practical solution in collaboration with the team.',
    name: 'Sara Javan',
    role: 'Senior UI UX Designer, Clinic To Cloud',
    photo: saraJavanWebP,
  },
  {
    text: 'As a leader, he is also considerate and open to fresh ideas giving his teammates the opportunity to shine.',
    name: 'Denmark Tabiolo',
    role: 'ReactJS Developer, Adally',
    photo: denmarkWebP,
  },
  {
    text: 'His warm personality made the whole remote experience much better.',
    name: 'Dustin Watkins',
    role: 'Co-Founder and Head of Engineering, Databased',
    photo: dustinWebP,
  },
  {
    text: 'He is knowledgeable not only on front-end, but on backend and devops roles as well.',
    name: 'Vanessa Faith Abordo',
    role: 'Software Engineer, Snapzio Inc.',
    photo: personVanessaFaithAbordo.photo.webP,
  },
];

function Nav(): JSX.Element {
  const { resolvedTheme, setTheme, systemTheme } = useTheme();
  // Switching back to what the OS uses resumes following the OS, instead of pinning a choice forever.
  const toggleTheme = (): void => {
    const next = resolvedTheme?.startsWith('dark') ? 'light' : 'dark';
    setTheme(next === systemTheme ? 'system' : next);
  };
  const { scrollY } = useScroll();
  const [overHero, setOverHero] = useState(true);
  useMotionValueEvent(scrollY, 'change', () => {
    const hero = document.getElementById('MainPage');
    setOverHero(!!hero && hero.getBoundingClientRect().bottom > 48);
  });
  return (
    <header className={overHero ? `${s.nav} ${s.navOnDark}` : s.nav}>
      <a href='#MainPage'>Deejay Geroso</a>
      <nav aria-label='Site navigation'>
        <a href='#About'>About</a>
        <a href='#Projects'>Work</a>
        <a href='#Footer'>Contact</a>
        <button
          type='button'
          aria-label='Switch between light and dark'
          onClick={toggleTheme}>
          <svg
            width='16'
            height='16'
            viewBox='0 0 16 16'
            aria-hidden='true'>
            <circle
              cx='8'
              cy='8'
              r='7'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            />
            <path
              d='M8 1a7 7 0 0 1 0 14z'
              fill='currentColor'
            />
          </svg>
        </button>
      </nav>
    </header>
  );
}

function Hero(): JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.45], ['0vh', '3vh']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const y = useTransform(scrollYProgress, [0.4, 1], ['0vh', '14vh']);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) executeTitleTypeAnimation();
  }, []);

  return (
    <section
      ref={ref}
      id='MainPage'
      className={s.hero}>
      <div className={s.heroStage}>
        <motion.div
          className={s.portrait}
          style={{ scale, y }}>
          <Image
            id='profile-picture'
            src={deejay960x960WebP}
            alt='Deejay Geroso'
            priority
            fill
          />
        </motion.div>
        <motion.div
          className={s.heroText}
          style={{ opacity: textOpacity, y: textY }}>
          <h1 id='title1'>
            Hello, I&apos;m <span id='title1-author-name'>Deejay Geroso</span>
          </h1>
          <p id='title2'>I&apos;m a Software Engineer</p>
          <ViewMyWorkButton />
        </motion.div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}): JSX.Element {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Renders the final number on the server, then counts up from zero the first time it is seen. */
function CountUp({ to, delay }: { to: number; delay: number }): JSX.Element {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 1 });
  const count = useMotionValue(to);
  const rounded = useTransform(count, value => Math.round(value));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!inView) {
      count.set(0);
      return;
    }
    const controls = animate(count, to, { duration: 1.8, delay, ease: [0.2, 0.6, 0.3, 1] });
    return () => controls.stop();
  }, [count, delay, inView, to]);

  return (
    <>
      <span
        ref={ref}
        aria-hidden='true'>
        <motion.span>{rounded}</motion.span>+
      </span>
      <span className={s.srOnly}>{to}+</span>
    </>
  );
}

const facts = [
  { label: 'Years of experience', value: 10 },
  { label: 'Projects shipped', value: 10 },
  { label: 'Industries served', value: 5 },
];

function Statement(): JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.35', 'end end'] });
  const words = statement.split(' ');
  return (
    <>
      <section
        ref={ref}
        id='About'
        className={s.statement}>
        <h2>
          {words.map((word, i) => {
            const start = (i / words.length) * 0.8;
            return (
              <Word
                key={`${word}-${i}`}
                progress={scrollYProgress}
                range={[start, start + 0.08]}>
                {word}
              </Word>
            );
          })}
        </h2>
      </section>
      <dl className={s.facts}>
        {facts.map(({ label, value }, i) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <CountUp
                to={value}
                delay={i * 0.2}
              />
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function ProjectActions({ project }: { project: IProject }): JSX.Element {
  const [open, setOpen] = useState<'role' | 'team' | null>(null);
  const close = (): void => setOpen(null);
  return (
    <div className={s.actions}>
      <button
        type='button'
        aria-label={`My role at ${project.name}`}
        onClick={(): void => setOpen('role')}>
        My role
      </button>
      <button
        type='button'
        aria-label={`Team at ${project.name}`}
        onClick={(): void => setOpen('team')}>
        Team
      </button>
      <ProjectRoleModal
        open={open === 'role'}
        onClose={close}
        project={project}
      />
      <TeamMembersModal
        open={open === 'team'}
        onClose={close}
        teamMembers={project.members}
      />
    </div>
  );
}

function ProjectPreview({ project }: { project: IProject }): JSX.Element {
  const [open, setOpen] = useState(false);
  const photo = project.photos[0].webP;
  const close = (): void => setOpen(false);
  return (
    <>
      <button
        type='button'
        className={s.thumb}
        aria-label={`Preview ${project.name}`}
        aria-haspopup='dialog'
        onClick={(): void => setOpen(true)}>
        <Image
          src={photo}
          alt=''
          fill
        />
      </button>
      <Dialog
        open={open}
        onClose={close}
        maxWidth={false}
        slotProps={{
          backdrop: { className: s.previewBackdrop },
          paper: { className: s.preview, elevation: 0, 'aria-label': `${project.name} preview` },
        }}>
        <Image
          src={photo}
          alt={`${project.name} screenshot`}
        />
        <div className={s.previewCaption}>
          <p>
            <strong>{project.name}</strong>
            {project.description}
          </p>
          <button
            type='button'
            onClick={close}>
            Close
          </button>
        </div>
      </Dialog>
    </>
  );
}

function FeaturedProject({ project, photo, summary, tint, crop }: Feature): JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.75, 1]);
  const y = useTransform(scrollYProgress, [0, 0.6], ['-17vh', '0vh']);
  const barOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.48, 0.68], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.48, 0.68], ['3vh', '0vh']);

  // The buttons sit under the enlarged screenshot until it shrinks, so keyboard focus skips ahead to reveal them.
  const revealText = (): void => {
    if (scrollYProgress.get() < 0.68) ref.current?.scrollIntoView({ block: 'end' });
  };

  return (
    <article
      ref={ref}
      onFocus={revealText}
      className={s.feature}
      style={{ '--tint-light': tint[0], '--tint-dark': tint[1] } as CSSProperties}>
      <div className={s.featureStage}>
        <motion.div
          className={s.featureText}
          style={{ opacity: textOpacity, y: textY }}>
          <h3>{project.name}</h3>
          <p>{summary}</p>
          <ProjectActions project={project} />
        </motion.div>
        <motion.div
          className={s.frame}
          style={{ scale, y }}>
          <motion.div
            className={s.frameBar}
            style={{ opacity: barOpacity }}
            aria-hidden='true'>
            <i />
            <i />
            <i />
          </motion.div>
          <div
            className={s.shot}
            style={{ aspectRatio: crop.ratio }}>
            <Image
              src={photo}
              alt={`${project.name} screenshot`}
              width={2000}
              height={1200}
              style={{ transform: `translateY(${crop.shift})` }}
            />
          </div>
        </motion.div>
      </div>
    </article>
  );
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** Hydration-safe: matches the server (false) first, then the visitor's setting. */
const usePrefersReducedMotion = (): boolean =>
  useSyncExternalStore(
    onChange => {
      const query = window.matchMedia(REDUCED_MOTION);
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

const QUOTE_INTERVAL_MS = 5000;

/** `direction` is 1 when moving forward (out to the left, in from the right) and -1 when going back. */
const slide = {
  enter: (direction: number) => ({ x: `${direction * 100}vw` }),
  center: { x: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
  exit: (direction: number) => ({
    x: `${direction * -100}vw`,
    transition: { duration: 0.4, ease: [0.6, 0, 0.9, 0.4] as const },
  }),
};
const fade = { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } };

function Quotes(): JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reducedMotion = usePrefersReducedMotion();
  const [[index, direction], setPosition] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const playing = inView && !paused && !held && !reducedMotion;
  const quote = quotes[index];

  const move = (step: number): void =>
    setPosition(([current]) => [(current + step + quotes.length) % quotes.length, step]);

  // Restarts on every change, so a manual step also gets its full five seconds.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => move(1), QUOTE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [playing, index]);

  return (
    <section
      ref={ref}
      id='Testimonials'
      className={s.quotes}>
      <h2>From people I’ve worked with</h2>
      <div
        className={s.quoteStage}
        aria-live={playing ? 'off' : 'polite'}
        onPointerEnter={(event): void => setHeld(event.pointerType === 'mouse')}
        onPointerLeave={(): void => setHeld(false)}>
        <AnimatePresence
          mode='wait'
          initial={false}
          custom={direction}>
          <motion.figure
            key={quote.name}
            custom={direction}
            variants={reducedMotion ? fade : slide}
            initial='enter'
            animate='center'
            exit='exit'>
            <blockquote>“{quote.text}”</blockquote>
            <figcaption>
              <Image
                src={quote.photo}
                alt=''
                width={56}
                height={56}
              />
              <span>
                <strong>{quote.name}</strong>
                {quote.role}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className={s.quoteNav}>
        <button
          type='button'
          aria-label='Previous quote'
          onClick={(): void => move(-1)}>
          ‹
        </button>
        <button
          type='button'
          aria-label='Next quote'
          onClick={(): void => move(1)}>
          ›
        </button>
        {!reducedMotion && (
          <button
            type='button'
            className={s.quotePause}
            onClick={(): void => setPaused(!paused)}>
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
    </section>
  );
}

const socials: Record<string, { label: string; Icon: typeof GitHub }> = {
  facebook: { label: 'Facebook', Icon: Facebook },
  github: { label: 'GitHub', Icon: GitHub },
  instagram: { label: 'Instagram', Icon: Instagram },
  linkedin: { label: 'LinkedIn', Icon: LinkedIn },
  twitter: { label: 'X', Icon: X },
};

export default function ScrollStory(): JSX.Element {
  const linkedIn = contacts.socialMedias.find(({ id }) => id === 'linkedin');
  return (
    <div className={s.page}>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <section
          id='Projects'
          aria-label='Work'>
          {features.map(feature => (
            <FeaturedProject
              key={feature.project.name}
              {...feature}
            />
          ))}
          <div className={s.more}>
            <h2>More work</h2>
            <ul>
              {moreWork.map(project => (
                <li key={project.name}>
                  <ProjectPreview project={project} />
                  <div className={s.moreText}>
                    <h3>{project.name}</h3>
                    <p>{project.position}</p>
                  </div>
                  <ProjectActions project={project} />
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Quotes />
      </main>
      <footer
        id='Footer'
        className={s.contact}>
        <h2>Let’s talk.</h2>
        <a
          className={s.cta}
          href={linkedIn?.link}
          target='_blank'
          rel='noopener noreferrer'>
          Message me on LinkedIn
        </a>
        <ul>
          {contacts.socialMedias.map(({ id, link }) => {
            const social = socials[id];
            if (!social) return null;
            const { label, Icon } = social;
            return (
              <li key={id}>
                <a
                  href={link}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={label}
                  title={label}>
                  <Icon fontSize='inherit' />
                </a>
              </li>
            );
          })}
        </ul>
      </footer>
    </div>
  );
}
