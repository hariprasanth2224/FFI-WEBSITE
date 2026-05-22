'use client'

import { useEffect, useState, useRef } from 'react'

export function useActiveSection(sectionIds: string[], offset = 80): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? '')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect()
    }

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      // Find the entry that is most visible and intersecting
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

      if (visible.length > 0) {
        setActiveSection(visible[0].target.id)
      }
    }

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin: `-${offset}px 0px -55% 0px`,
      threshold: [0, 0.1, 0.25, 0.5],
    })

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observerRef.current?.observe(el)
    })

    return () => {
      observerRef.current?.disconnect()
    }
  }, [sectionIds, offset])

  return activeSection
}
