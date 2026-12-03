import LogoLoop from './LogoLoop.jsx'
import BlurText from './BlurText.jsx'
import { GridPattern } from '@/components/ui/grid-pattern'
import { MorphingText } from '@/components/ui/morphing-text'
import { BrainCircuit } from 'lucide-react'
import {
  SiCss,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiLivekit,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si'

const techLogos = [
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org', hoverColor: '#3178c6' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com', hoverColor: '#38bdf8' },
  { node: <SiVercel />, title: 'Vercel', href: 'https://vercel.com' },
  { node: <SiGithub />, title: 'GitHub', href: 'https://github.com' },
  { node: <SiDocker />, title: 'Docker', href: 'https://www.docker.com', hoverColor: '#2496ed' },
  { node: <SiPrisma />, title: 'Prisma', href: 'https://www.prisma.io' },
  { node: <SiSupabase />, title: 'Supabase', href: 'https://supabase.com', hoverColor: '#3ecf8e' },
  { node: <SiReact />, title: 'React', href: 'https://react.dev', hoverColor: '#61dafb' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/docs/Web/JavaScript', hoverColor: '#f7df1e' },
  { node: <SiHtml5 />, title: 'HTML5', href: 'https://developer.mozilla.org/docs/Web/HTML', hoverColor: '#e34f26' },
  { node: <SiCss />, title: 'CSS3', href: 'https://developer.mozilla.org/docs/Web/CSS', hoverColor: '#1572b6' },
  { node: <SiPython />, title: 'Python', href: 'https://www.python.org', hoverColor: '#3776ab' },
  { node: <SiFastapi />, title: 'FastAPI', href: 'https://fastapi.tiangolo.com', hoverColor: '#009688' },
  { node: <SiDjango />, title: 'Django', href: 'https://www.djangoproject.com', hoverColor: '#44b78b' },
  { node: <SiLivekit />, title: 'LiveKit', href: 'https://livekit.io', hoverColor: '#7259f7' },
  { node: <SiRedis />, title: 'Redis', href: 'https://redis.io', hoverColor: '#dc382d' },
  { node: <SiGrafana />, title: 'Grafana', href: 'https://grafana.com', hoverColor: '#f46800' },
  { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org', hoverColor: '#83cd29' },
  { node: <SiPostgresql />, title: 'PostgreSQL', href: 'https://www.postgresql.org', hoverColor: '#6699cc' },
  { node: <SiVite />, title: 'Vite', href: 'https://vite.dev', hoverColor: '#bd34fe' },
  { node: <SiGit />, title: 'Git', href: 'https://git-scm.com', hoverColor: '#f05032' },
  { node: <SiLinux />, title: 'Linux', href: 'https://www.linux.org', hoverColor: '#f5c542' },
  { node: <BrainCircuit />, title: 'Artificial Intelligence' },
  { node: <SiTensorflow />, title: 'TensorFlow', href: 'https://www.tensorflow.org', hoverColor: '#ff6f00' },
  { node: <SiScikitlearn />, title: 'scikit-learn', href: 'https://scikit-learn.org', hoverColor: '#f7931e' },
]

const techNames = techLogos.map(({ title }) => title.toUpperCase())

export function SkillsSection() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-heading">
      <GridPattern
        className="skills-grid"
        width={36}
        height={36}
        strokeDasharray="3 5"
      />
      <div className="skills-content">
        <p className="skills-eyebrow">
          <span className="skills-eyebrow-mark" aria-hidden="true" />
          MY TECHNOLOGY STACK
        </p>
        <div className="skills-heading" id="skills-heading" role="heading" aria-level={2}>
          <BlurText
            className="skills-heading-text"
            text="Tools I use to turn ideas into fast interfaces and reliable products."
            animateBy="characters"
            direction="bottom"
            delay={45}
            stepDuration={0.3}
            blur={10}
            distance={24}
            trigger="view"
          />
        </div>
        <MorphingText
          className="skills-morphing-text"
          texts={techNames}
        />

        <div className="skills-logo-frame">
          <LogoLoop
            className="skills-logo-loop"
            logos={techLogos}
            speed={100}
            direction="left"
            logoHeight={48}
            gap={56}
            hoverSpeed={0}
            scaleOnHover
            intro={false}
            ariaLabel="Technologies and tools"
          />
        </div>
      </div>
    </section>
  )
}