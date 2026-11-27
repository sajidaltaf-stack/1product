import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

export const getCMS = cache(() => getPayload({ config }))
