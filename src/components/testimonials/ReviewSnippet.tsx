'use client'

import Image from 'next/image'
import { useLang } from '@/lib/i18n/context'
import BrandSymbol from '@/components/ui/BrandSymbol'
import type { Testimonial } from './TestimonialsDisplay'

/** Compact review shown next to the buy button; links to the full list (#reviews) below. */
export default function ReviewSnippet({
  items,
  isProductSpecific,
}: {
  items: Testimonial[]
  isProductSpecific: boolean
}) {
  const { t } = useLang()
  const tr = t.testimonials
  if (items.length === 0) return null

  // Prefer a review with a photo — it carries more weight than text alone
  const featured = items.find(i => (i.media_urls ?? []).length > 0) ?? items[0]
  const photo = featured.media_urls?.[0]

  return (
    <div className="mt-6 bg-linen p-4">
      <p className="text-[10px] tracking-[0.2em] uppercase text-teal font-semibold mb-3">
        {isProductSpecific ? tr.snippetTitleProduct : tr.snippetTitle}
      </p>
      <div className="flex gap-3 items-start">
        {photo && (
          <div className="relative w-14 h-14 shrink-0 overflow-hidden bg-white">
            <Image src={photo} alt="" fill className="object-cover" sizes="56px" />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[13px] leading-snug text-ink italic line-clamp-3">&ldquo;{featured.text}&rdquo;</p>
          <p className="mt-1.5 text-[11px] text-stone">
            {featured.name}
            {featured.location && ` · ${featured.location}`}
          </p>
          {!isProductSpecific && featured.product_name && (
            <p className="mt-0.5 text-[10px] text-teal tracking-wide">
              ✦ {tr.aboutPiece}: {featured.product_name}
            </p>
          )}
        </div>
      </div>
      <a
        href="#reviews"
        className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-stone underline underline-offset-2 hover:text-ink transition-colors"
      >
        <BrandSymbol size={10} />
        {tr.seeAll} ({items.length})
      </a>
    </div>
  )
}
