'use client'

import { Container } from '@/components/Container'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

export function AboutContent() {
  return (
    <SimpleLayout
      title="I'm Maxim Birulia. I live in New York City, where I design the future."
      intro="I've worked on everything from enterprise software to consumer websites. Today, I'm focused on building products that help people work better together. In my spare time, I enjoy rock climbing and trying new restaurants."
    >
      <Container className="mt-16">
        <Section title="Professional Experience">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold">Senior Software Engineer at TechCorp</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">2020 - Present</p>
              <p className="mt-2">
                Leading development of cloud-based solutions for enterprise clients.
                Specializing in React, TypeScript, and serverless architectures.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Frontend Developer at WebSolutions</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">2018 - 2020</p>
              <p className="mt-2">
                Developed responsive web applications with a focus on performance
                and accessibility. Worked with React, Redux, and Next.js.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Education" className="mt-12">
          <div>
            <h3 className="text-lg font-bold">Master's in Computer Science</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">University of Technology, 2018</p>
            <p className="mt-2">
              Focused on Human-Computer Interaction and Software Engineering
            </p>
          </div>
        </Section>

        <Section title="Skills" className="mt-12">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <li className="rounded-lg bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800">
              JavaScript/TypeScript
            </li>
            <li className="rounded-lg bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800">
              React & Next.js
            </li>
            <li className="rounded-lg bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800">
              Node.js
            </li>
            <li className="rounded-lg bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800">
              UI/UX Design
            </li>
            <li className="rounded-lg bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800">
              AWS
            </li>
            <li className="rounded-lg bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800">
              GraphQL
            </li>
          </ul>
        </Section>
      </Container>
    </SimpleLayout>
  )
}