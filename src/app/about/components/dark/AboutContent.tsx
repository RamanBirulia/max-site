'use client'

import { Container } from '@/components/Container'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

export function AboutContent() {
  return (
    <SimpleLayout
      title="I'm Maxim Birulia. By night, I'm a passionate leathercrafter."
      intro="When I'm not writing code, I spend my evenings crafting leather goods. From wallets to bags, I enjoy the tactile experience of working with leather and creating functional art that combines tradition with modern design."
    >
      <Container className="mt-16">
        <Section title="Leathercraft Journey">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold">Self-Taught Leathercrafter</h3>
              <p className="text-sm text-zinc-400">2019 - Present</p>
              <p className="mt-2">
                Started with simple card holders and gradually advanced to more complex projects
                like messenger bags and custom notebook covers. Learning traditional techniques
                while incorporating modern design aesthetics.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Workshop Participation</h3>
              <p className="text-sm text-zinc-400">2021</p>
              <p className="mt-2">
                Attended a series of workshops with master leathercrafter James Miller,
                focusing on advanced stitching techniques and leather finishing.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Favorite Projects" className="mt-12">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold">Hand-Stitched Messenger Bag</h3>
              <p className="mt-2">
                A fully lined messenger bag with multiple pockets, made from full-grain
                vegetable-tanned leather. Completely hand-stitched with saddle stitch technique.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Minimalist Wallet Collection</h3>
              <p className="mt-2">
                A series of slim wallets designed for different carrying preferences, from
                card-only minimalist designs to more traditional bi-fold options.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Leathercraft Tools & Techniques" className="mt-12">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <li className="rounded-lg bg-zinc-800 px-3 py-1 text-sm">
              Saddle Stitching
            </li>
            <li className="rounded-lg bg-zinc-800 px-3 py-1 text-sm">
              Edge Burnishing
            </li>
            <li className="rounded-lg bg-zinc-800 px-3 py-1 text-sm">
              Leather Dyeing
            </li>
            <li className="rounded-lg bg-zinc-800 px-3 py-1 text-sm">
              Pattern Making
            </li>
            <li className="rounded-lg bg-zinc-800 px-3 py-1 text-sm">
              Skiving
            </li>
            <li className="rounded-lg bg-zinc-800 px-3 py-1 text-sm">
              Wet Forming
            </li>
          </ul>
        </Section>
      </Container>
    </SimpleLayout>
  )
}