// ============================================================================
// FREIGHT MICRO-SAAS SHARED TYPES
// Unified domain model combining: warp-tools, LoadFlow, LoadPilot, AI Freight Manager
// ============================================================================

// ─────────────────────────────────────────────────────────────
// Core Primitives & Utilities
// ─────────────────────────────────────────────────────────────

export type Cuid = string & { readonly __brand: unique symbol };
export type Email = string & { readonly __brand: unique symbol };
export type PhoneNumber = string & { readonly __brand: unique symbol };
export type CurrencyCode = 'PLN' | 'EUR' | 'USD' | 'GBP';
export type IsoDate = string & { readonly __brand: unique symbol };
export type IsoDateTime = string & { readonly __brand: unique symbol };

export function cuid(): Cuid {
  return crypto.randomUUID() as Cuid;
}

export function email(value: string): Email {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    throw new Error(`Invalid email: ${value}`);
  }
  return value as Email;
}

export function phoneNumber(value: string): PhoneNumber {
  return value as PhoneNumber;
}

export function isoDate(value: string): IsoDate {
  return value as IsoDate;
}

export function isoDateTime(value: string): IsoDateTime {
  return value as IsoDateTime;
}

export type MoneyCents = number & { readonly __brand: unique symbol };
export function moneyCents(value: number): MoneyCents {
  return Math.round(value) as MoneyCents;
}

export function moneyFromCents(cents: MoneyCents, currency: CurrencyCode = 'PLN'): string {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

// ─────────────────────────────────────────────────────────────
// Enums (matching LoadFlow + LoadPilot + AI Freight Manager)
// ─────────────────────────────────────────────────────────────

export enum OrgType {
  BROKER = 'BROKER',
  CARRIER = 'CARRIER',
  SHIPPER = 'SHIPPER',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED',
  INVITED = 'INVITED',
}

// Load Status - LoadFlow state machine (10 states)
export enum LoadStatus {
  POSTED = 'POSTED',
  CARRIER_ASSIGNED = 'CARRIER_ASSIGNED',
  RATE_CONFIRMED = 'RATE_CONFIRMED',
  DISPATCHED = 'DISPATCHED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  POD_VERIFIED = 'POD_VERIFIED',
  INVOICED = 'INVOICED',
  CLOSED = 'CLOSED',
  CANCELLED = 'CANCELLED',
}

// Carrier response to tender
export enum CarrierResponse {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
}

// Rate confirmation status
export enum RateStatus {
  CONFIRMED = 'CONFIRMED',
  SUPERSEDED = 'SUPERSEDED',
}

// Compliance flags
export enum FlagStatus {
  OPEN = 'OPEN',
  RESOLVED = 'RESOLVED',
  OVERRIDDEN = 'OVERRIDDEN',
}

export enum FlagSeverity {
  BLOCKING = 'BLOCKING',
  WARNING = 'WARNING',
}

export enum AuthorityStatus {
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  INACTIVE = 'INACTIVE',
  REVOKED = 'REVOKED',
}

export enum AuditOutcome {
  ALLOWED = 'ALLOWED',
  DENIED = 'DENIED',
}

// Assignment status (LoadPilot + AI Freight Manager)
export enum AssignmentStatus {
  PLANNED = 'PLANNED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

// Deal pipeline (AI Freight Manager CRM)
export enum DealStage {
  NEW = 'NEW',
  QUALIFIED = 'QUALIFIED',
  PROPOSAL = 'PROPOSAL',
  NEGOTIATION = 'NEGOTIATION',
  WON = 'WON',
  LOST = 'LOST',
}

// Task types
export enum TaskType {
  CALL = 'CALL',
  EMAIL = 'EMAIL',
  MEETING = 'MEETING',
  FOLLOW_UP = 'FOLLOW_UP',
  DOCUMENT = 'DOCUMENT',
  QUOTE = 'QUOTE',
  OTHER = 'OTHER',
}

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  OVERDUE = 'OVERDUE',
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

// Activity types (CRM)
export enum ActivityType {
  CALL = 'CALL',
  EMAIL = 'EMAIL',
  MEETING = 'MEETING',
  NOTE = 'NOTE',
  PROPOSAL_SENT = 'PROPOSAL_SENT',
  QUOTE_SENT = 'QUOTE_SENT',
  CONTRACT_SIGNED = 'CONTRACT_SIGNED',
  ORDER_CREATED = 'ORDER_CREATED',
  CUSTOM = 'CUSTOM',
}

// Order source tracking (AI Freight Manager)
export enum OrderSource {
  MANUAL = 'MANUAL',
  EMAIL_PARSED = 'EMAIL_PARSED',
  FREIGHT_EXCHANGE = 'FREIGHT_EXCHANGE',
  CLIENT_PORTAL = 'CLIENT_PORTAL',
  AI_FOUND = 'AI_FOUND',
  RETURN_LOAD = 'RETURN_LOAD',
}

// Load type
export enum LoadType {
  FTL = 'FTL',
  LTL = 'LTL',
  PARTIAL = 'PARTIAL',
  EXPRESS = 'EXPRESS',
  DEDICATED = 'DEDICATED',
}

// Equipment types
export enum EquipmentType {
  DRY_VAN = 'DRY_VAN',
  REEFER = 'REEFER',
  FLATBED = 'FLATBED',
  STEP_DECK = 'STEP_DECK',
  DOUBLE_DROP = 'DOUBLE_DROP',
  POWER_ONLY = 'POWER_ONLY',
  CONTAINER = 'CONTAINER',
  CURTAINSIDE = 'CURTAINSIDE',
  TANKER = 'TANKER',
  SPECIALIZED = 'SPECIALIZED',
}

// ─────────────────────────────────────────────────────────────
// Organization & Identity
// ─────────────────────────────────────────────────────────────

export interface Organization {
  id: Cuid;
  type: OrgType;
  name: string;
  contactEmail: Email;
  phone?: PhoneNumber;
  mcNumber?: string;
  dotNumber?: string;
  city?: string;
  state?: string;
  country: string; // ISO 3166-1 alpha-2
  vatNumber?: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  // Settings
  settings?: OrganizationSettings;
  subscription?: Subscription;
}

export interface OrganizationSettings {
  timezone: string; // IANA timezone
  currency: CurrencyCode;
  dateFormat: string;
  language: string;
  // Compliance settings
  autoBlockNonCompliantCarriers: boolean;
  requirePodForDelivery: boolean;
  // AI settings
  aiEnabled: boolean;
  aiProvider: 'ollama' | 'groq' | 'openrouter';
  aiModel: string;
  // Notification settings
  emailNotifications: boolean;
  slackWebhook?: string;
}

export interface Subscription {
  id: Cuid;
  orgId: Cuid;
  paddleSubscriptionId: string;
  paddlePriceId: string;
  status: 'active' | 'trialing' | 'past_due' | 'canceled' | 'paused';
  currentPeriodStart: IsoDateTime;
  currentPeriodEnd: IsoDateTime;
  cancelAtPeriodEnd: boolean;
  trialEnd?: IsoDateTime;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

// ─────────────────────────────────────────────────────────────
// Users & RBAC (LoadFlow model)
// ─────────────────────────────────────────────────────────────

export interface User {
  id: Cuid;
  email: Email;
  name: string;
  passwordHash: string;
  status: UserStatus;
  orgId: Cuid;
  org?: Organization;
  lastLoginAt?: IsoDateTime;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  roles?: UserRole[];
  sessions?: Session[];
}

export interface Permission {
  key: string;
  label: string;
  description: string;
  category: string;
  forBroker: boolean;
  forCarrier: boolean;
  sortOrder: number;
}

export interface Role {
  id: Cuid;
  orgId: Cuid;
  name: string;
  description?: string;
  isSystem: boolean;
  createdAt: IsoDateTime;
  permissions?: RolePermission[];
  users?: UserRole[];
}

export interface RolePermission {
  roleId: Cuid;
  permissionKey: string;
  permission?: Permission;
}

export interface UserRole {
  userId: Cuid;
  roleId: Cuid;
  assignedAt: IsoDateTime;
  assignedById?: Cuid;
  role?: Role;
}

export interface Session {
  id: Cuid;
  userId: Cuid;
  expiresAt: IsoDateTime;
  createdAt: IsoDateTime;
  ip?: string;
  userAgent?: string;
}

export interface Invite {
  id: Cuid;
  orgId: Cuid;
  email: Email;
  name: string;
  token: string;
  expiresAt: IsoDateTime;
  acceptedAt?: IsoDateTime;
  revokedAt?: IsoDateTime;
  createdAt: IsoDateTime;
  invitedById: Cuid;
  roles?: InviteRole[];
}

export interface InviteRole {
  inviteId: Cuid;
  roleId: Cuid;
}

// ─────────────────────────────────────────────────────────────
// Carrier Compliance (LoadFlow)
// ─────────────────────────────────────────────────────────────

export interface CarrierCompliance {
  id: Cuid;
  orgId: Cuid;
  org?: Organization;

  insuranceProvider: string;
  insurancePolicyNumber: string;
  insuranceExpiry: IsoDateTime;
  cargoInsuranceCents: MoneyCents;
  autoLiabilityCents: MoneyCents;

  mcNumber: string;
  dotNumber: string;
  authorityStatus: AuthorityStatus;

  approvedEquipment: EquipmentType[]; // Stored as JSON in SQLite
  approvedCommodities: string[]; // Stored as JSON

  notes?: string;
  updatedAt: IsoDateTime;
  updatedById?: Cuid;
}

export interface ComplianceFlag {
  id: Cuid;
  loadId: Cuid;
  carrierOrgId: Cuid;
  code: string;
  severity: FlagSeverity;
  message: string;
  status: FlagStatus;
  raisedAt: IsoDateTime;
  resolvedAt?: IsoDateTime;
  overriddenById?: Cuid;
  overrideReason?: string;
  overriddenAt?: IsoDateTime;
}

// Compliance rule codes (LoadFlow)
export const COMPLIANCE_RULES = {
  INSURANCE_EXPIRED: 'INSURANCE_EXPIRED',
  INSURANCE_EXPIRING_SOON: 'INSURANCE_EXPIRING_SOON',
  AUTHORITY_INACTIVE: 'AUTHORITY_INACTIVE',
  AUTHORITY_REVOKED: 'AUTHORITY_REVOKED',
  INSUFFICIENT_CARGO_COVERAGE: 'INSUFFICIENT_CARGO_COVERAGE',
  EQUIPMENT_NOT_APPROVED: 'EQUIPMENT_NOT_APPROVED',
  COMMODITY_NOT_APPROVED: 'COMMODITY_NOT_APPROVED',
  NO_COMPLIANCE_RECORD: 'NO_COMPLIANCE_RECORD',
} as const;

// ─────────────────────────────────────────────────────────────
// Loads & Orders (LoadFlow + LoadPilot + AI Freight Manager)
// ─────────────────────────────────────────────────────────────

export interface Load {
  id: Cuid;
  reference: string; // Human-readable reference (e.g., "LD-2024-001234")

  shipperOrgId: Cuid;
  shipperOrg?: Organization;
  brokerOrgId: Cuid;
  brokerOrg?: Organization;
  carrierOrgId?: Cuid;
  carrierOrg?: Organization;

  status: LoadStatus;
  carrierResponse: CarrierResponse;

  originCity: string;
  originState: string;
  originCountry: string;
  originLat?: number;
  originLng?: number;
  destCity: string;
  destState: string;
  destCountry: string;
  destLat?: number;
  destLng?: number;

  pickupAt: IsoDateTime;
  deliverBy: IsoDateTime;

  commodity: string;
  equipmentType: EquipmentType;
  weightLbs: number;
  declaredValueCents: MoneyCents;
  offeredRateCents: MoneyCents;

  // Rate confirmation (frozen at dispatch)
  confirmedRateConfirmationId?: Cuid;
  confirmedRate?: RateConfirmation;

  // AI Freight Manager extensions
  orderNumber?: string; // Our order numbering
  orderSource?: OrderSource;
  loadType?: LoadType;
  distanceKm?: number;
  estimatedDurationHours?: number;

  // Margin calculator (AI Freight Manager)
  clientRateCents?: MoneyCents;
  carrierRateCents?: MoneyCents;
  fuelCostCents?: MoneyCents;
  tollCostCents?: MoneyCents;
  emptyKmCostCents?: MoneyCents;
  marginAmountCents?: MoneyCents;
  marginPct?: number;

  notes?: string;
  createdById: Cuid;
  createdBy?: User;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  // Relations
  rateConfirmations?: RateConfirmation[];
  complianceFlags?: ComplianceFlag[];
  pods?: ProofOfDelivery[];
  auditLogs?: AuditLog[];
  assignments?: Assignment[];
}

export interface RateConfirmation {
  id: Cuid;
  loadId: Cuid;
  load?: Load;
  version: number;

  baseRateCents: MoneyCents;
  accessorials: Accessorial[]; // JSON in SQLite
  totalRateCents: MoneyCents;

  status: RateStatus;
  carrierOrgId: Cuid;
  notes?: string;

  createdById: Cuid;
  createdBy?: User;
  createdAt: IsoDateTime;

  confirmedFor?: Load;
}

export interface Accessorial {
  code: string;
  label: string;
  amountCents: MoneyCents;
}

export interface ProofOfDelivery {
  id: Cuid;
  loadId: Cuid;
  load?: Load;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  data: Buffer; // Stored as BYTES in SQLite
  notes?: string;
  uploadedById: Cuid;
  uploadedBy?: User;
  uploadedAt: IsoDateTime;
  verifiedById?: Cuid;
  verifiedBy?: User;
  verifiedAt?: IsoDateTime;
}

// ─────────────────────────────────────────────────────────────
// Assignments & Fleet (LoadPilot + AI Freight Manager)
// ─────────────────────────────────────────────────────────────

export interface Vehicle {
  id: Cuid;
  orgId: Cuid;
  regNumber: string;
  vin?: string;
  brand: string;
  model: string;
  year: number;
  equipmentType: EquipmentType;
  maxWeightKg: number;
  maxVolumeM3?: number;
  lengthCm?: number;
  widthCm?: number;
  heightCm?: number;
  isOwned: boolean;
  isActive: boolean;
  currentLat?: number;
  currentLng?: number;
  lastLocationUpdate?: IsoDateTime;
  nextInspectionAt?: IsoDateTime;
  insuranceExpiry?: IsoDateTime;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface Driver {
  id: Cuid;
  orgId: Cuid;
  firstName: string;
  lastName: string;
  email?: Email;
  phone?: PhoneNumber;
  licenseNumber: string;
  licenseExpiry: IsoDateTime;
  licenseCategories: string[]; // e.g., ['C', 'CE', 'C1E']
  adrCertificates: string[]; // ADR classes
  medicalExpiry: IsoDateTime;
  isAvailable: boolean;
  currentLat?: number;
  currentLng?: number;
  lastLocationUpdate?: IsoDateTime;
  hireDate: IsoDateTime;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface Assignment {
  id: Cuid;
  orgId: Cuid;
  vehicleId: Cuid;
  vehicle?: Vehicle;
  driverId?: Cuid;
  driver?: Driver;
  orderId?: Cuid;
  order?: Load;
  startDate: IsoDateTime;
  endDate?: IsoDateTime;
  status: AssignmentStatus;
  notes?: string;
  createdById: Cuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  // LoadPilot fields
  busyFrom?: IsoDateTime;
  busyUntil?: IsoDateTime;
  occupiedFrom?: IsoDateTime;
  occupiedUntil?: IsoDateTime;
  confirmedAt?: IsoDateTime;
  completedAt?: IsoDateTime;
  cancelledAt?: IsoDateTime;
}

// ─────────────────────────────────────────────────────────────
// CRM (AI Freight Manager)
// ─────────────────────────────────────────────────────────────

export interface Client {
  id: Cuid;
  orgId: Cuid;
  name: string;
  legalName?: string;
  nip?: string; // Polish NIP
  vatNumber?: string; // EU VAT
  krs?: string; // Polish KRS
  address: string;
  city: string;
  postalCode: string;
  country: string;
  contactEmail: Email;
  contactPhone?: PhoneNumber;
  website?: string;
  paymentTermsDays: number;
  currency: CurrencyCode;
  creditLimitCents?: MoneyCents;
  isActive: boolean;
  notes?: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  contacts?: Contact[];
  deals?: Deal[];
  orders?: Load[];
}

export interface Contact {
  id: Cuid;
  orgId: Cuid;
  clientId?: Cuid;
  carrierId?: Cuid;
  firstName: string;
  lastName: string;
  email?: Email;
  phone?: PhoneNumber;
  mobile?: PhoneNumber;
  position?: string;
  department?: string;
  isPrimary: boolean;
  isDecisionMaker: boolean;
  notes?: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  client?: Client;
  carrier?: Carrier;
  activities?: Activity[];
}

export interface Carrier {
  id: Cuid;
  orgId: Cuid;
  name: string;
  legalName?: string;
  nip?: string;
  mcNumber?: string;
  dotNumber?: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  contactEmail: Email;
  contactPhone?: PhoneNumber;
  paymentTermsDays: number;
  currency: CurrencyCode;
  isActive: boolean;
  isPreferred: boolean;
  rating?: number; // 1-5
  notes?: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  contacts?: Contact[];
  vehicles?: Vehicle[];
  drivers?: Driver[];
  compliance?: CarrierCompliance;
  orders?: Load[];
}

export interface Deal {
  id: Cuid;
  orgId: Cuid;
  clientId: Cuid;
  client?: Client;
  contactId?: Cuid;
  contact?: Contact;
  title: string;
  description?: string;
  stage: DealStage;
  probability: number; // 0-100
  valueCents: MoneyCents;
  currency: CurrencyCode;
  expectedCloseDate?: IsoDate;
  actualCloseDate?: IsoDateTime;
  lostReason?: string;
  source?: string;
  assignedToId?: Cuid;
  assignedTo?: User;
  createdById: Cuid;
  createdBy?: User;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;

  // Conversion to order
  convertedToOrderId?: Cuid;
  convertedAt?: IsoDateTime;

  activities?: Activity[];
  tasks?: Task[];
}

export interface Activity {
  id: Cuid;
  orgId: Cuid;
  type: ActivityType;
  subject: string;
  description?: string;
  occurredAt: IsoDateTime;
  durationMinutes?: number;
  // Polymorphic relations
  clientId?: Cuid;
  client?: Client;
  carrierId?: Cuid;
  carrier?: Carrier;
  contactId?: Cuid;
  contact?: Contact;
  dealId?: Cuid;
  deal?: Deal;
  orderId?: Cuid;
  order?: Load;
  taskId?: Cuid;
  task?: Task;
  userId: Cuid;
  user?: User;
  createdAt: IsoDateTime;
}

export interface Task {
  id: Cuid;
  orgId: Cuid;
  type: TaskType;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: IsoDateTime;
  completedAt?: IsoDateTime;
  // Polymorphic relations
  clientId?: Cuid;
  client?: Client;
  carrierId?: Cuid;
  carrier?: Carrier;
  contactId?: Cuid;
  contact?: Contact;
  dealId?: Cuid;
  deal?: Deal;
  orderId?: Cuid;
  order?: Load;
  assignedToId?: Cuid;
  assignedTo?: User;
  createdById: Cuid;
  createdBy?: User;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

// ─────────────────────────────────────────────────────────────
// Finance & Documents (AI Freight Manager + warp-tools)
// ─────────────────────────────────────────────────────────────

export interface Document {
  id: Cuid;
  orgId: Cuid;
  type: DocumentType;
  name: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  data: Buffer; // or S3/R2 key
  // Polymorphic
  clientId?: Cuid;
  carrierId?: Cuid;
  orderId?: Cuid;
  dealId?: Cuid;
  uploadedById: Cuid;
  createdAt: IsoDateTime;
}

export enum DocumentType {
  CMR = 'CMR',
  INVOICE = 'INVOICE',
  CONTRACT = 'CONTRACT',
  INSURANCE = 'INSURANCE',
  LICENSE = 'LICENSE',
  POD = 'POD',
  RATE_CON = 'RATE_CON',
  OTHER = 'OTHER',
}

export interface Invoice {
  id: Cuid;
  orgId: Cuid;
  number: string;
  type: InvoiceType;
  status: InvoiceStatus;
  // Parties
  clientId?: Cuid;
  client?: Client;
  carrierId?: Cuid;
  carrier?: Carrier;
  // Order reference
  orderId?: Cuid;
  order?: Load;
  // Amounts
  currency: CurrencyCode;
  netAmountCents: MoneyCents;
  vatAmountCents: MoneyCents;
  grossAmountCents: MoneyCents;
  vatRate: number; // e.g., 23 for 23%
  // Dates
  issueDate: IsoDate;
  dueDate: IsoDate;
  paidDate?: IsoDate;
  // KSeF (Polish e-invoicing)
  ksefReference?: string;
  ksefStatus?: KsefStatus;
  // PDF
  pdfData?: Buffer;
  sentAt?: IsoDateTime;
  createdById: Cuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export enum InvoiceType {
  SALES = 'SALES', // To client
  PURCHASE = 'PURCHASE', // From carrier
  CORRECTION = 'CORRECTION',
  PROFORMA = 'PROFORMA',
}

export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  PAID = 'PAID',
  PARTIAL = 'PARTIAL',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

export enum KsefStatus {
  NOT_SENT = 'NOT_SENT',
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  ERROR = 'ERROR',
}

// ─────────────────────────────────────────────────────────────
// Audit & Compliance (LoadFlow)
// ─────────────────────────────────────────────────────────────

export interface AuditLog {
  id: Cuid;
  ts: IsoDateTime;
  actorUserId?: Cuid;
  actorUser?: User;
  actorEmail?: string;
  actorName?: string;
  actorOrgId?: Cuid;
  actorOrg?: Organization;
  action: string;
  entityType: string;
  entityId?: Cuid;
  loadId?: Cuid;
  load?: Load;
  outcome: AuditOutcome;
  permission?: string;
  fromStatus?: string;
  toStatus?: string;
  summary: string;
  detail?: Record<string, unknown>;
  ip?: string;
  method?: string;
  path?: string;
}

// ─────────────────────────────────────────────────────────────
// AI & Analytics (LoadPilot + AI Freight Manager)
// ─────────────────────────────────────────────────────────────

export interface AiUsage {
  id: Cuid;
  orgId: Cuid;
  userId?: Cuid;
  model: string;
  provider: 'ollama' | 'groq' | 'openrouter' | 'anthropic' | 'openai';
  operation: AiOperation;
  inputTokens: number;
  outputTokens: number;
  costCents: MoneyCents;
  latencyMs: number;
  success: boolean;
  error?: string;
  metadata?: Record<string, unknown>;
  createdAt: IsoDateTime;
}

export enum AiOperation {
  EMAIL_PARSE = 'EMAIL_PARSE',
  LOAD_HUNT = 'LOAD_HUNT',
  CARRIER_MATCH = 'CARRIER_MATCH',
  RATE_NEGOTIATE = 'RATE_NEGOTIATE',
  ORDER_MONITOR = 'ORDER_MONITOR',
  EXCEPTION_MANAGE = 'EXCEPTION_MANAGE',
  FINANCIAL_CONTROL = 'FINANCIAL_CONTROL',
  DEAL_SCORE = 'DEAL_SCORE',
  ROUTE_OPTIMIZE = 'ROUTE_OPTIMIZE',
  DOCUMENT_EXTRACT = 'DOCUMENT_EXTRACT',
}

// LoadPilot Evaluation (pricing & dispatch decisions)
export interface Evaluation {
  id: Cuid;
  shipmentId: Cuid;
  candidateUnitId: Cuid;
  payout: MoneyCents;
  loadedCost: MoneyCents;
  deadheadMiles: number;
  deadheadCost: MoneyCents;
  totalCost: MoneyCents;
  profitUsd: MoneyCents;
  marginPct: number;
  suggestedBid: MoneyCents;
  costSource: string;
  pricingPassed: boolean;
  capacityPassed: boolean;
  schedulePassed: boolean;
  weightPassed: boolean;
  locationPassed: boolean;
  offerOpenUnexpired: boolean;
  eligible: boolean;
  rejectionReasons: string[];
  policySnapshot: Record<string, unknown>;
  evaluatedAtSim: IsoDateTime;
  evaluatedAtWall: IsoDateTime;
}

// LoadPilot Autopilot
export interface AutopilotRun {
  id: Cuid;
  status: 'running' | 'completed' | 'stopped' | 'error';
  mode: 'fixed_rate' | 'open_bid' | 'both';
  settings: AutopilotSettings;
  startedAtSim: IsoDateTime;
  deadlineAtSim: IsoDateTime;
  stoppedAtSim?: IsoDateTime;
  lastAttemptAtSim?: IsoDateTime;
  ordersReserved: number;
  estimatedLossCents: MoneyCents;
  pendingEstimatedLossCents: MoneyCents;
  consecutiveErrors: number;
}

export interface AutopilotSettings {
  maxOrdersPerHour: number;
  maxSpendPerHourCents: MoneyCents;
  minMarginPct: number;
  maxDeadheadMiles: number;
  allowedEquipmentTypes: EquipmentType[];
  allowedCommodities: string[];
  excludedCarriers: Cuid[];
  requiredComplianceFlags: string[]; // Must NOT have these flags
}

// ─────────────────────────────────────────────────────────────
// Routing & Maps (OSRM + AI Freight Manager)
// ─────────────────────────────────────────────────────────────

export interface RoutePoint {
  lat: number;
  lng: number;
  address?: string;
  city?: string;
  country?: string;
  stopOrder: number;
  type: 'pickup' | 'delivery' | 'waypoint';
  plannedArrival?: IsoDateTime;
  plannedDeparture?: IsoDateTime;
  actualArrival?: IsoDateTime;
  actualDeparture?: IsoDateTime;
}

export interface Route {
  id: Cuid;
  orgId: Cuid;
  orderId?: Cuid;
  name: string;
  points: RoutePoint[];
  geometry: GeoJSON.LineString; // OSRM geometry
  distanceKm: number;
  durationHours: number;
  tollCostCents?: MoneyCents;
  fuelCostCents?: MoneyCents;
  totalCostCents?: MoneyCents;
  isOptimized: boolean;
  createdById: Cuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

// ─────────────────────────────────────────────────────────────
// Integrations & Webhooks
// ─────────────────────────────────────────────────────────────

export interface Integration {
  id: Cuid;
  orgId: Cuid;
  type: IntegrationType;
  name: string;
  config: Record<string, unknown>; // Encrypted sensitive fields
  isActive: boolean;
  lastSyncAt?: IsoDateTime;
  lastError?: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export enum IntegrationType {
  TRANS_EU = 'TRANS_EU',
  TIMOCOM = 'TIMOCOM',
  FREIGHT_EXCHANGE = 'FREIGHT_EXCHANGE',
  EMAIL_IMAP = 'EMAIL_IMAP',
  EMAIL_SMTP = 'EMAIL_SMTP',
  ACCOUNTING_SOFTWARE = 'ACCOUNTING_SOFTWARE',
  TELEMATICS = 'TELEMATICS',
  FUEL_CARD = 'FUEL_CARD',
  TOLL_SYSTEM = 'TOLL_SYSTEM',
  KSEF = 'KSEF',
  PADDLE = 'PADDLE',
  WEBHOOK = 'WEBHOOK',
}

export interface WebhookEvent {
  id: Cuid;
  orgId: Cuid;
  integrationId?: Cuid;
  type: string;
  payload: Record<string, unknown>;
  headers: Record<string, string>;
  processed: boolean;
  processedAt?: IsoDateTime;
  error?: string;
  retryCount: number;
  createdAt: IsoDateTime;
}

// ─────────────────────────────────────────────────────────────
// Notifications
// ─────────────────────────────────────────────────────────────

export interface Notification {
  id: Cuid;
  orgId: Cuid;
  userId?: Cuid;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  read: boolean;
  readAt?: IsoDateTime;
  createdAt: IsoDateTime;
}

export enum NotificationType {
  ORDER_ASSIGNED = 'ORDER_ASSIGNED',
  ORDER_STATUS_CHANGED = 'ORDER_STATUS_CHANGED',
  COMPLIANCE_FLAG = 'COMPLIANCE_FLAG',
  CARRIER_EXPIRY = 'CARRIER_EXPIRY',
  DRIVER_EXPIRY = 'DRIVER_EXPIRY',
  VEHICLE_INSPECTION = 'VEHICLE_INSPECTION',
  INVOICE_DUE = 'INVOICE_DUE',
  INVOICE_PAID = 'INVOICE_PAID',
  TASK_DUE = 'TASK_DUE',
  TASK_OVERDUE = 'TASK_OVERDUE',
  DEAL_STAGE_CHANGED = 'DEAL_STAGE_CHANGED',
  AI_INSIGHT = 'AI_INSIGHT',
  SYSTEM = 'SYSTEM',
}

// ─────────────────────────────────────────────────────────────
// Pagination & Filtering
// ─────────────────────────────────────────────────────────────

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface DateRangeFilter {
  from?: IsoDateTime;
  to?: IsoDateTime;
}

export interface LoadFilter extends PaginationParams, DateRangeFilter {
  status?: LoadStatus[];
  carrierOrgId?: Cuid;
  shipperOrgId?: Cuid;
  equipmentType?: EquipmentType[];
  originCity?: string;
  destCity?: string;
  minRateCents?: MoneyCents;
  maxRateCents?: MoneyCents;
}

export interface DealFilter extends PaginationParams, DateRangeFilter {
  stage?: DealStage[];
  clientId?: Cuid;
  assignedToId?: Cuid;
  minValueCents?: MoneyCents;
  maxValueCents?: MoneyCents;
}

export interface AssignmentFilter extends PaginationParams, DateRangeFilter {
  vehicleId?: Cuid;
  driverId?: Cuid;
  orderId?: Cuid;
  status?: AssignmentStatus[];
}

// ─────────────────────────────────────────────────────────────
// API Response Types
// ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ResponseMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  validationErrors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ResponseMeta {
  requestId: string;
  timestamp: IsoDateTime;
  version: string;
}

// ─────────────────────────────────────────────────────────────
// Dashboard & Analytics
// ─────────────────────────────────────────────────────────────

export interface DashboardKpis {
  activeOrders: number;
  totalRevenueCents: MoneyCents;
  totalMarginCents: MoneyCents;
  avgMarginPct: number;
  pendingInvoicesCents: MoneyCents;
  overdueInvoicesCents: MoneyCents;
  activeVehicles: number;
  availableDrivers: number;
  openDeals: number;
  dealsWonThisMonth: number;
  dealsLostThisMonth: number;
  aiUsageThisMonth: number;
  aiCostThisMonthCents: MoneyCents;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  metadata?: Record<string, unknown>;
}

export interface TimeSeriesData {
  period: 'day' | 'week' | 'month' | 'quarter' | 'year';
  data: ChartDataPoint[];
}

export interface TopEntity {
  id: Cuid;
  name: string;
  value: number;
  changePct?: number;
}

// ─────────────────────────────────────────────────────────────
// Lead Gen (Path C)
// ─────────────────────────────────────────────────────────────

export interface Lead {
  id: Cuid;
  orgId: Cuid; // Our org that owns the lead
  source: LeadSource;
  externalId?: string; // ID from source system (Apollo, LinkedIn, etc.)

  // Company info
  companyName: string;
  companyDomain?: string;
  companyLinkedIn?: string;
  industry?: string;
  employeeCount?: number;
  revenueRange?: string;
  location?: string;
  country?: string;

  // Contact info
  contactName?: string;
  contactTitle?: string;
  contactEmail?: Email;
  contactPhone?: PhoneNumber;
  contactLinkedIn?: string;

  // Qualification
  status: LeadStatus;
  score?: number; // 0-100
  icpFit?: 'high' | 'medium' | 'low';
  intentSignals?: string[];
  technographics?: string[];

  // Enrichment data
  apolloData?: Record<string, unknown>;
  linkedInData?: Record<string, unknown>;
  websiteData?: Record<string, unknown>;

  // Pipeline
  assignedToId?: Cuid;
  dealId?: Cuid;
  lastContactAt?: IsoDateTime;
  nextFollowUpAt?: IsoDateTime;
  notes?: string;

  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export enum LeadSource {
  APOLLO = 'APOLLO',
  LINKEDIN = 'LINKEDIN',
  GOOGLE_MAPS = 'GOOGLE_MAPS',
  WEBSITE_FORM = 'WEBSITE_FORM',
  REFERRAL = 'REFERRAL',
  FREIGHT_EXCHANGE = 'FREIGHT_EXCHANGE',
  TRADE_SHOW = 'TRADE_SHOW',
  COLD_OUTREACH = 'COLD_OUTREACH',
  INBOUND = 'INBOUND',
  MANUAL = 'MANUAL',
}

export enum LeadStatus {
  NEW = 'NEW',
  ENRICHED = 'ENRICHED',
  QUALIFIED = 'QUALIFIED',
  CONTACTED = 'CONTACTED',
  RESPONDED = 'RESPONDED',
  MEETING_BOOKED = 'MEETING_BOOKED',
  PROPOSAL_SENT = 'PROPOSAL_SENT',
  NEGOTIATING = 'NEGOTIATING',
  CONVERTED = 'CONVERTED',
  LOST = 'LOST',
  UNSUBSCRIBED = 'UNSUBSCRIBED',
}

export interface OutreachCampaign {
  id: Cuid;
  orgId: Cuid;
  name: string;
  description?: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  channel: 'email' | 'linkedin' | 'phone' | 'multi';
  steps: OutreachStep[];
  targetListId?: Cuid;
  stats: CampaignStats;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface OutreachStep {
  id: Cuid;
  campaignId: Cuid;
  order: number;
  channel: 'email' | 'linkedin' | 'phone';
  templateId?: Cuid;
  delayDays: number;
  conditions?: Record<string, unknown>;
}

export interface CampaignStats {
  totalLeads: number;
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  replied: number;
  bounced: number;
  unsubscribed: number;
  meetingsBooked: number;
  converted: number;
}

export interface EmailTemplate {
  id: Cuid;
  orgId: Cuid;
  name: string;
  subject: string;
  bodyHtml: string;
  bodyText: string;
  variables: string[]; // e.g., ['{{firstName}}', '{{companyName}}']
  category: 'cold' | 'follow_up' | 'proposal' | 'meeting_request' | 'breakup';
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}