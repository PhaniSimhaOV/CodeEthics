// This template requires the Embla Auto Scroll plugin to be installed:
//
// npm install embla-carousel-auto-scroll

'use client'

import AutoScroll from 'embla-carousel-auto-scroll'

import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import Image from 'next/image'
import { Client } from '@/payload-types'
import { staticClientLogos } from '@/constants/clients'
import { cn } from '@/lib/utils'

type LogoItem = {
  key: string
  name: string
  src: string
  website?: string | null
  background: string
  fullBleed?: boolean
}

const ClientLogoSection = ({ logos }: { logos: Client[] }) => {
  const items: LogoItem[] = [
    ...(logos ?? []).flatMap((logo) =>
      typeof logo.logo === 'object' && logo.logo.url
        ? [
            {
              key: logo.id,
              name: logo.name,
              src: logo.logo.url,
              website: logo.website,
              background: '#ffffff',
            },
          ]
        : [],
    ),
    ...staticClientLogos.map((logo) => ({ ...logo, key: logo.name, src: logo.image })),
  ]

  return (
    <section>
      {items.length > 0 ? (
        <div className="py-10 md:py-16 lg:py-20">
          <div className="container px-4 overflow-hidden">
            <Carousel opts={{ loop: true }} plugins={[AutoScroll({ playOnInit: true })]}>
              <CarouselContent className="ml-0">
                {/* The list is doubled so the loop always has more slides than fit on screen */}
                {[...items, ...items].map((logo, index) => {
                  const tile = (
                    <div
                      className={cn(
                        'flex h-16 w-36 items-center justify-center overflow-hidden rounded-md border border-white/10 md:h-20 md:w-44',
                        !logo.fullBleed && 'p-3',
                      )}
                      style={{ backgroundColor: logo.background }}
                    >
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        height={80}
                        width={176}
                        className="h-full w-full object-contain block"
                      />
                    </div>
                  )

                  return (
                    <CarouselItem
                      key={logo.key + index}
                      className="flex basis-1/2 justify-center pl-0 md:basis-1/3 lg:basis-1/5"
                    >
                      {logo.website ? (
                        <a href={logo.website} target="_blank" rel="noopener noreferrer">
                          {tile}
                        </a>
                      ) : (
                        tile
                      )}
                    </CarouselItem>
                  )
                })}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default ClientLogoSection
