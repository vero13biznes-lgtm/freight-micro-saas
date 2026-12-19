// Database package exports
export { prisma, default } from './client'
export type {
  Organization,
  User,
  Load,
  Carrier,
  Client,
  Deal,
  Task,
  Activity,
  Vehicle,
  Driver,
  Assignment,
  Invoice,
  Document,
  Route,
  Lead,
  OutreachCampaign,
  EmailTemplate,
  // ... all other types
} from '@prisma/client'