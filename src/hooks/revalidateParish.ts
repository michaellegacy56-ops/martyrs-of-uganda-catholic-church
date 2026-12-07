import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

const invalidate = (tag: string) => revalidateTag(tag, 'max')

export const revalidateEditorial =
  (listTag: string, detailPrefix?: string): CollectionAfterChangeHook =>
  ({ doc, previousDoc, req }) => {
    if (req.context.disableRevalidate) return doc

    invalidate(listTag)

    if (detailPrefix) {
      if (doc?.slug) invalidate(`${detailPrefix}:${doc.slug}`)
      if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
        invalidate(`${detailPrefix}:${previousDoc.slug}`)
      }
    }

    return doc
  }

export const revalidateEditorialDelete =
  (listTag: string, detailPrefix?: string): CollectionAfterDeleteHook =>
  ({ doc, req }) => {
    if (req.context.disableRevalidate) return doc

    invalidate(listTag)
    if (detailPrefix && doc?.slug) invalidate(`${detailPrefix}:${doc.slug}`)
    return doc
  }

export const revalidateAllPublicContent: CollectionAfterChangeHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) {
    for (const tag of ['events', 'parish-pages', 'liturgies', 'calendar']) invalidate(tag)
  }
  return doc
}

export const revalidateAllPublicContentDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) {
    for (const tag of ['events', 'parish-pages', 'liturgies', 'calendar']) invalidate(tag)
  }
  return doc
}
