
import type { Access, FieldAccess } from 'payload'

export type ParishAdminRole =
  | 'super_admin'
  | 'event_editor'
  | 'gallery_editor'

type ParishUser = {
  collection?: string
  role?: ParishAdminRole
} | null | undefined

export function hasParishRole(
  user: unknown,
  roles: ParishAdminRole[],
) {
  const parishUser = user as ParishUser

  return (
    parishUser?.collection === 'admins' &&
    !!parishUser.role &&
    roles.includes(parishUser.role)
  )
}

// Collection-level permissions
export const isSuperAdmin: Access = ({ req }) =>
  hasParishRole(req.user, ['super_admin'])

export const canEditEvents: Access = ({ req }) =>
  hasParishRole(req.user, ['super_admin', 'event_editor'])

export const canEditGalleries: Access = ({ req }) =>
  hasParishRole(req.user, [
    'super_admin',
    'event_editor',
    'gallery_editor',
  ])

// Field-level permissions
export const isSuperAdminField: FieldAccess = ({ req }) =>
  hasParishRole(req.user, ['super_admin'])

export const canEditEventsField: FieldAccess = ({ req }) =>
  hasParishRole(req.user, ['super_admin', 'event_editor'])

export const canEditGalleriesField: FieldAccess = ({ req }) =>
  hasParishRole(req.user, [
    'super_admin',
    'event_editor',
    'gallery_editor',
  ])
