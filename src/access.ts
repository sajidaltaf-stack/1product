import type { Access } from 'payload'

export const anyone: Access = () => true

export const authenticated: Access = ({ req }) => Boolean(req.user)

export const publishedOrUser: Access = ({ req }) => {
  if (req.user) return true
  return { status: { equals: 'published' } }
}

export const approvedReviewOrUser: Access = ({ req }) => {
  if (req.user) return true
  return { approved: { equals: true } }
}
