import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CircularGallery from './CircularGallery.jsx'
import type { Theme } from '@/components/theme-context'

const projects = [
  {
    text: 'Nova Analytics',
    description: 'A focused analytics workspace concept for turning complex product data into clear, actionable insights.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85',
    alt: 'Laptop displaying a data analytics dashboard',
    href: 'https://example.com/?project=nova-analytics',
  },
  {
    text: 'Orbit Finance',
    description: 'A modern finance platform concept designed to make personal spending and financial goals easier to understand.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1600&q=85',
    alt: 'Mobile finance app displayed on a smartphone',
    href: 'https://example.com/?project=orbit-finance',
  },
  {
    text: 'Mono Commerce',
    description: 'A clean storefront concept with a considered product-first layout and a streamlined shopping experience.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1600&q=85',
    alt: 'Colorful digital product and interface design work',
    href: 'https://example.com/?project=mono-commerce',
  },
  {
    text: 'Atlas AI Workspace',
    description: 'An AI workspace concept that brings useful assistants, notes, and team knowledge into one calm interface.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85',
    alt: 'Developer workspace with a laptop and code editor',
    href: 'https://example.com/?project=atlas-ai',
  },
  {
    text: 'Flow Collaboration',
    description: 'A collaboration product concept for keeping project updates, conversations, and next steps in sync.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85',
    alt: 'Creative team collaborating around a table',
    href: 'https://example.com/?project=flow-collaboration',
  },
]

type ProjectsSectionProps = {
  theme: Theme
}

export function ProjectsSection({ theme }: ProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projects[activeIndex] ?? projects[0]

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="projects-content">
        <div className="projects-header">
          <div>
            <p className="projects-eyebrow">
              <span className="projects-eyebrow-mark" aria-hidden="true" />
              MY PROJECTS
            </p>
            <h2 className="projects-heading" id="projects-heading">A few things I could build</h2>
            <p className="projects-intro">
              A first look at the kind of thoughtful digital products I love bringing to life.
            </p>
          </div>
        </div>

        <div className="projects-gallery-frame">
          <CircularGallery
            items={projects}
            className="projects-gallery"
            aria-label="Portfolio projects"
            bend={2.2}
            textColor={theme === 'dark' ? '#f5f3ff' : '#211b2b'}
            borderRadius={0.06}
            font="700 30px Inter, sans-serif"
            itemSize={0.95}
            itemAspect={1.12}
            gap={0.24}
            wave={0.75}
            fadeEdges={0.08}
            shadow={0.28}
            scrollSpeed={1.5}
            scrollEase={0.06}
            onActiveChange={setActiveIndex}
          />
        </div>
        <div className="projects-action">
          <Button
            render={
              <a
                href={activeProject.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${activeProject.text} project (opens in a new tab)`}
              />
            }
            size="lg"
            className="projects-view-button"
          >
            VIEW PROJECT
            <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  )
}