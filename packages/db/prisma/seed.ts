// Comprehensive seed data for development and demo
import { PrismaClient, OrgType, UserStatus, LoadStatus, EquipmentType, DealStage, TaskStatus, TaskPriority, ActivityType, OrderSource, LoadType, CurrencyCode, InvoiceType, InvoiceStatus, LeadSource, LeadStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Clean up existing data (development only)
  if (process.env.NODE_ENV === 'development') {
    console.log('🧹 Cleaning existing data...')
    await prisma.auditLog.deleteMany()
    await prisma.notification.deleteMany()
    await prisma.webhookEvent.deleteMany()
    await prisma.integration.deleteMany()
    await prisma.autopilotRun.deleteMany()
    await prisma.evaluation.deleteMany()
    await prisma.aiUsage.deleteMany()
    await prisma.route.deleteMany()
    await prisma.invoice.deleteMany()
    await prisma.document.deleteMany()
    await prisma.task.deleteMany()
    await prisma.activity.deleteMany()
    await prisma.deal.deleteMany()
    await prisma.contact.deleteMany()
    await prisma.client.deleteMany()
    await prisma.carrier.deleteMany()
    await prisma.assignment.deleteMany()
    await prisma.driver.deleteMany()
    await prisma.vehicle.deleteMany()
    await prisma.proofOfDelivery.deleteMany()
    await prisma.complianceFlag.deleteMany()
    await prisma.rateConfirmation.deleteMany()
    await prisma.load.deleteMany()
    await prisma.carrierCompliance.deleteMany()
    await prisma.session.deleteMany()
    await prisma.userRole.deleteMany()
    await prisma.inviteRole.deleteMany()
    await prisma.invite.deleteMany()
    await prisma.rolePermission.deleteMany()
    await prisma.role.deleteMany()
    await prisma.user.deleteMany()
    await prisma.organization.deleteMany()
    await prisma.lead.deleteMany()
    await prisma.outreachEvent.deleteMany()
    await prisma.outreachStep.deleteMany()
    await prisma.outreachCampaign.deleteMany()
    await prisma.emailTemplate.deleteMany()
    await prisma.permission.deleteMany()
    await prisma.subscription.deleteMany()
  }

  // ============================================================
  // PERMISSIONS (LoadFlow RBAC)
  // ============================================================
  const permissions = [
    // Broker permissions
    { key: 'load.create', label: 'Create loads', description: 'Post new loads to the board', category: 'Loads', forBroker: true, forCarrier: false, sortOrder: 1 },
    { key: 'load.read', label: 'View loads', description: 'View load board and details', category: 'Loads', forBroker: true, forCarrier: true, sortOrder: 2 },
    { key: 'load.update', label: 'Update loads', description: 'Modify load details', category: 'Loads', forBroker: true, forCarrier: false, sortOrder: 3 },
    { key: 'load.delete', label: 'Delete loads', description: 'Cancel/delete loads', category: 'Loads', forBroker: true, forCarrier: false, sortOrder: 4 },
    { key: 'load.assign_carrier', label: 'Assign carrier', description: 'Tender load to a carrier', category: 'Loads', forBroker: true, forCarrier: false, sortOrder: 5 },
    { key: 'load.accept_decline', label: 'Accept/decline tender', description: 'Carrier response to tender', category: 'Loads', forBroker: false, forCarrier: true, sortOrder: 6 },
    { key: 'rate.confirm', label: 'Confirm rates', description: 'Confirm rate agreements', category: 'Rates', forBroker: true, forCarrier: false, sortOrder: 10 },
    { key: 'rate.read', label: 'View rates', description: 'View rate confirmations', category: 'Rates', forBroker: true, forCarrier: true, sortOrder: 11 },
    { key: 'compliance.read', label: 'View compliance', description: 'View carrier compliance status', category: 'Compliance', forBroker: true, forCarrier: true, sortOrder: 15 },
    { key: 'compliance.manage', label: 'Manage compliance', description: 'Update carrier compliance records', category: 'Compliance', forBroker: true, forCarrier: false, sortOrder: 16 },
    { key: 'compliance.override', label: 'Override compliance flags', description: 'Force past blocking compliance flags', category: 'Compliance', forBroker: true, forCarrier: false, sortOrder: 17 },
    { key: 'pod.upload', label: 'Upload POD', description: 'Upload proof of delivery', category: 'Documents', forBroker: false, forCarrier: true, sortOrder: 20 },
    { key: 'pod.verify', label: 'Verify POD', description: 'Verify proof of delivery', category: 'Documents', forBroker: true, forCarrier: false, sortOrder: 21 },
    { key: 'fleet.manage', label: 'Manage fleet', description: 'Manage vehicles and drivers', category: 'Fleet', forBroker: true, forCarrier: true, sortOrder: 25 },
    { key: 'dispatch.manage', label: 'Manage dispatch', description: 'Create and manage assignments', category: 'Dispatch', forBroker: true, forCarrier: false, sortOrder: 30 },
    { key: 'client.manage', label: 'Manage clients', description: 'CRUD clients and contacts', category: 'CRM', forBroker: true, forCarrier: false, sortOrder: 35 },
    { key: 'deal.manage', label: 'Manage deals', description: 'CRUD deals and pipeline', category: 'CRM', forBroker: true, forCarrier: false, sortOrder: 36 },
    { key: 'invoice.manage', label: 'Manage invoices', description: 'Create and manage invoices', category: 'Finance', forBroker: true, forCarrier: true, sortOrder: 40 },
    { key: 'analytics.read', label: 'View analytics', description: 'View dashboards and reports', category: 'Analytics', forBroker: true, forCarrier: true, sortOrder: 45 },
    { key: 'ai.use', label: 'Use AI features', description: 'Access AI-powered features', category: 'AI', forBroker: true, forCarrier: false, sortOrder: 50 },
    { key: 'settings.manage', label: 'Manage settings', description: 'Organization settings', category: 'Settings', forBroker: true, forCarrier: true, sortOrder: 55 },
    { key: 'staff.manage', label: 'Manage staff', description: 'Invite and manage users', category: 'Settings', forBroker: true, forCarrier: false, sortOrder: 56 },
    { key: 'lead.manage', label: 'Manage leads', description: 'CRUD leads and outreach', category: 'Lead Gen', forBroker: true, forCarrier: false, sortOrder: 60 },
  ]

  for (const perm of permissions) {
    await prisma.permission.upsert({
      where: { key: perm.key },
      update: perm,
      create: perm,
    })
  }
  console.log(`✅ Created ${permissions.length} permissions`)

  // ============================================================
  // DEMO ORGANIZATION
  // ============================================================
  const passwordHash = await bcrypt.hash('demo123456', 12)

  const demoOrg = await prisma.organization.create({
    data: {
      type: OrgType.BROKER,
      name: 'EM Truck Sp. z o.o.',
      contactEmail: 'biuro@emtruck.pl',
      phone: '+48 123 456 789',
      mcNumber: 'MC-123456',
      dotNumber: 'DOT-789012',
      city: 'Warszawa',
      state: 'Mazowieckie',
      country: 'PL',
      vatNumber: 'PL1234567890',
      settings: {
        timezone: 'Europe/Warsaw',
        currency: 'PLN',
        dateFormat: 'DD.MM.YYYY',
        language: 'pl',
        autoBlockNonCompliantCarriers: true,
        requirePodForDelivery: true,
        aiEnabled: true,
        aiProvider: 'ollama',
        aiModel: 'qwen2.5:7b',
        emailNotifications: true,
      },
    },
  })
  console.log(`✅ Created organization: ${demoOrg.name}`)

  // ============================================================
  // SYSTEM ROLE (Organization Administrator)
  // ============================================================
  const adminRole = await prisma.role.create({
    data: {
      orgId: demoOrg.id,
      name: 'Organization Administrator',
      description: 'Full access to all features',
      isSystem: true,
      permissions: {
        create: permissions.map(p => ({ permissionKey: p.key })),
      },
    },
  })
  console.log(`✅ Created system role: ${adminRole.name}`)

  // ============================================================
  // DEMO USER
  // ============================================================
  const demoUser = await prisma.user.create({
    data: {
      email: 'admin@emtruck.pl',
      name: 'Jan Kowalski',
      passwordHash,
      status: UserStatus.ACTIVE,
      orgId: demoOrg.id,
      roles: {
        create: { roleId: adminRole.id },
      },
    },
  })
  console.log(`✅ Created user: ${demoUser.email}`)

  // ============================================================
  // CARRIER COMPLIANCE (LoadFlow)
  // ============================================================
  const carriersData = [
    {
      name: 'TransPolska Sp. z o.o.',
      mcNumber: 'MC-789012',
      dotNumber: 'DOT-345678',
      insuranceProvider: 'PZU',
      insurancePolicyNumber: 'POL-2024-001234',
      insuranceExpiry: new Date('2025-12-31'),
      cargoInsuranceCents: 50000000, // 500,000 PLN
      autoLiabilityCents: 100000000, // 1,000,000 PLN
      authorityStatus: AuthorityStatus.ACTIVE,
      approvedEquipment: [EquipmentType.DRY_VAN, EquipmentType.REEFER, EquipmentType.CURTAINSIDE],
      approvedCommodities: ['General freight', 'Food products', 'Building materials', 'Automotive parts'],
    },
    {
      name: 'EuroCarrier GmbH',
      mcNumber: 'MC-456789',
      dotNumber: 'DOT-901234',
      insuranceProvider: 'Allianz',
      insurancePolicyNumber: 'ALZ-2024-005678',
      insuranceExpiry: new Date('2025-06-15'),
      cargoInsuranceCents: 75000000,
      autoLiabilityCents: 150000000,
      authorityStatus: AuthorityStatus.ACTIVE,
      approvedEquipment: [EquipmentType.DRY_VAN, EquipmentType.FLATBED, EquipmentType.STEP_DECK],
      approvedCommodities: ['Steel', 'Machinery', 'Construction materials', 'Oversized cargo'],
    },
    {
      name: 'Baltic Logistics UAB',
      mcNumber: 'MC-111222',
      dotNumber: 'DOT-333444',
      insuranceProvider: 'BTA',
      insurancePolicyNumber: 'BTA-2024-009999',
      insuranceExpiry: new Date('2024-12-20'), // EXPIRING SOON - will trigger warning
      cargoInsuranceCents: 30000000,
      autoLiabilityCents: 50000000,
      authorityStatus: AuthorityStatus.ACTIVE,
      approvedEquipment: [EquipmentType.DRY_VAN, EquipmentType.CURTAINSIDE],
      approvedCommodities: ['General freight', 'Consumer goods', 'Textiles'],
    },
    {
      name: 'Problematic Carrier Ltd.',
      mcNumber: 'MC-999999',
      dotNumber: 'DOT-888888',
      insuranceProvider: 'Expired Insurance Co.',
      insurancePolicyNumber: 'EXP-2023-000001',
      insuranceExpiry: new Date('2023-12-31'), // EXPIRED - will trigger blocking
      cargoInsuranceCents: 10000000,
      autoLiabilityCents: 20000000,
      authorityStatus: AuthorityStatus.REVOKED, // REVOKED - will trigger blocking
      approvedEquipment: [EquipmentType.DRY_VAN],
      approvedCommodities: ['General freight'],
    },
  ]

  const createdCarriers = []
  for (const c of carriersData) {
    const carrierOrg = await prisma.organization.create({
      data: {
        type: OrgType.CARRIER,
        name: c.name,
        contactEmail: `contact@${c.name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.pl`,
        phone: '+48 987 654 321',
        mcNumber: c.mcNumber,
        dotNumber: c.dotNumber,
        city: 'Warszawa',
        country: 'PL',
      },
    })

    await prisma.carrierCompliance.create({
      data: {
        orgId: carrierOrg.id,
        insuranceProvider: c.insuranceProvider,
        insurancePolicyNumber: c.insurancePolicyNumber,
        insuranceExpiry: c.insuranceExpiry,
        cargoInsuranceCents: c.cargoInsuranceCents,
        autoLiabilityCents: c.autoLiabilityCents,
        mcNumber: c.mcNumber,
        dotNumber: c.dotNumber,
        authorityStatus: c.authorityStatus,
        approvedEquipment: c.approvedEquipment,
        approvedCommodities: c.approvedCommodities,
        updatedById: demoUser.id,
      },
    })

    await prisma.carrier.create({
      data: {
        orgId: demoOrg.id,
        name: c.name,
        legalName: c.name,
        mcNumber: c.mcNumber,
        dotNumber: c.dotNumber,
        address: 'ul. Przemysłowa 15',
        city: 'Warszawa',
        postalCode: '01-001',
        country: 'PL',
        contactEmail: `dispatch@${c.name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.pl`,
        contactPhone: '+48 987 654 321',
        paymentTermsDays: 30,
        currency: 'PLN',
        isActive: true,
        isPreferred: c.name !== 'Problematic Carrier Ltd.',
        rating: c.name === 'TransPolska Sp. z o.o.' ? 4.8 : c.name === 'EuroCarrier GmbH' ? 4.5 : c.name === 'Baltic Logistics UAB' ? 4.2 : 2.0,
      },
    })

    createdCarriers.push(carrierOrg)
  }
  console.log(`✅ Created ${carriersData.length} carriers with compliance records`)

  // ============================================================
  // CLIENTS (AI Freight Manager CRM)
  // ============================================================
  const clientsData = [
    {
      name: 'IKEA Industry Poland',
      legalName: 'IKEA Industry Poland Sp. z o.o.',
      nip: '5251234567',
      krs: '0000123456',
      address: 'ul. Przemysłowa 1',
      city: 'Radomsko',
      postalCode: '97-500',
      contactEmail: 'logistics@ikea.com',
      contactPhone: '+48 44 123 45 67',
      paymentTermsDays: 45,
      creditLimitCents: 200000000, // 2,000,000 PLN
      notes: 'Kluczowy klient - transport mebli i elementów drewnianych. Regularne zamówienia FTL Polska-Niemcy.',
    },
    {
      name: 'ArcelorMittal Poland',
      legalName: 'ArcelorMittal Poland S.A.',
      nip: '6349876543',
      krs: '0000654321',
      address: 'ul. Metalowców 10',
      city: 'Dąbrowa Górnicza',
      postalCode: '42-500',
      contactEmail: 'supply.chain@arcelormittal.com',
      contactPhone: '+48 32 987 65 43',
      paymentTermsDays: 60,
      creditLimitCents: 500000000, // 5,000,000 PLN
      notes: 'Transport stalowych produktów płaskich i długich. Wymaga flatbed/step-deck. Ścisłe okna czasowe.',
    },
    {
      name: 'Lidl Polska',
      legalName: 'Lidl Polska Sp. z o.o.',
      nip: '5213334445',
      krs: '0000777888',
      address: 'ul. Handlowa 5',
      city: 'Janki',
      postalCode: '05-090',
      contactEmail: 'transport@lidl.pl',
      contactPhone: '+48 22 333 44 55',
      paymentTermsDays: 30,
      creditLimitCents: 150000000,
      notes: 'Dystrybucja produktów spożywczych. Wymaga refr (REEFER). Ścisła łańcuch chłodu.',
    },
    {
      name: 'Polski Koncern Naftowy ORLEN',
      legalName: 'Polski Koncern Naftowy ORLEN S.A.',
      nip: '7741234567',
      krs: '0000222333',
      address: 'ul. Chemików 7',
      city: 'Płock',
      postalCode: '09-411',
      contactEmail: 'logistics@orlen.pl',
      contactPhone: '+48 24 123 45 67',
      paymentTermsDays: 45,
      creditLimitCents: 300000000,
      notes: 'Transport produktów chemicznych i petrochemicznych. Wymaga ADR, cysterny.',
    },
    {
      name: 'Meble Vox Sp. z o.o.',
      legalName: 'Meble Vox Sp. z o.o.',
      nip: '5791112223',
      krs: '0000444555',
      address: 'ul. Fabryczna 12',
      city: 'Bydgoszcz',
      postalCode: '85-001',
      contactEmail: 'logistyka@vox.pl',
      contactPhone: '+48 52 111 22 33',
      paymentTermsDays: 30,
      creditLimitCents: 100000000,
      notes: 'Producent mebli. Regularny transport do magazynów w Polsce i Niemczech.',
    },
  ]

  const createdClients = []
  for (const c of clientsData) {
    const client = await prisma.client.create({
      data: {
        orgId: demoOrg.id,
        name: c.name,
        legalName: c.legalName,
        nip: c.nip,
        krs: c.krs,
        address: c.address,
        city: c.city,
        postalCode: c.postalCode,
        country: 'PL',
        contactEmail: c.contactEmail,
        contactPhone: c.contactPhone,
        paymentTermsDays: c.paymentTermsDays,
        currency: 'PLN',
        creditLimitCents: c.creditLimitCents,
        isActive: true,
        notes: c.notes,
      },
    })
    createdClients.push(client)

    // Create primary contact
    await prisma.contact.create({
      data: {
        orgId: demoOrg.id,
        clientId: client.id,
        firstName: c.name.includes('IKEA') ? 'Anna' : c.name.includes('ArcelorMittal') ? 'Piotr' : c.name.includes('Lidl') ? 'Katarzyna' : c.name.includes('ORLEN') ? 'Marek' : 'Tomasz',
        lastName: 'Nowak',
        email: c.contactEmail,
        phone: c.contactPhone,
        position: 'Logistics Manager',
        department: 'Supply Chain',
        isPrimary: true,
        isDecisionMaker: true,
      },
    })
  }
  console.log(`✅ Created ${clientsData.length} clients with primary contacts`)

  // ============================================================
  // VEHICLES & DRIVERS (Fleet)
  // ============================================================
  const vehiclesData = [
    { regNumber: 'WA 12345', brand: 'Volvo', model: 'FH 500', year: 2022, equipmentType: EquipmentType.DRY_VAN, maxWeightKg: 24000, maxVolumeM3: 90, isOwned: true },
    { regNumber: 'WA 12346', brand: 'Scania', model: 'R 450', year: 2021, equipmentType: EquipmentType.REEFER, maxWeightKg: 23500, maxVolumeM3: 85, isOwned: true },
    { regNumber: 'WA 12347', brand: 'MAN', model: 'TGX 480', year: 2023, equipmentType: EquipmentType.CURTAINSIDE, maxWeightKg: 24000, maxVolumeM3: 92, isOwned: true },
    { regNumber: 'WA 12348', brand: 'DAF', model: 'XF 460', year: 2020, equipmentType: EquipmentType.FLATBED, maxWeightKg: 25000, maxVolumeM3: 0, isOwned: true },
    { regNumber: 'WA 12349', brand: 'Mercedes', model: 'Actros 530', year: 2022, equipmentType: EquipmentType.STEP_DECK, maxWeightKg: 24500, maxVolumeM3: 0, isOwned: false }, // Subcontracted
    { regNumber: 'WA 12350', brand: 'Volvo', model: 'FH 500', year: 2021, equipmentType: EquipmentType.DRY_VAN, maxWeightKg: 24000, maxVolumeM3: 90, isOwned: true },
  ]

  const createdVehicles = []
  for (const v of vehiclesData) {
    const vehicle = await prisma.vehicle.create({
      data: {
        orgId: demoOrg.id,
        regNumber: v.regNumber,
        vin: `VIN${Math.random().toString(36).substring(2, 19).toUpperCase()}`,
        brand: v.brand,
        model: v.model,
        year: v.year,
        equipmentType: v.equipmentType,
        maxWeightKg: v.maxWeightKg,
        maxVolumeM3: v.maxVolumeM3,
        lengthCm: v.equipmentType === EquipmentType.FLATBED || v.equipmentType === EquipmentType.STEP_DECK ? 1360 : undefined,
        widthCm: 245,
        heightCm: v.equipmentType === EquipmentType.FLATBED || v.equipmentType === EquipmentType.STEP_DECK ? 300 : 270,
        isOwned: v.isOwned,
        isActive: true,
        nextInspectionAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        insuranceExpiry: new Date('2025-12-31'),
      },
    })
    createdVehicles.push(vehicle)
  }

  const driversData = [
    { firstName: 'Jan', lastName: 'Kowalski', licenseNumber: 'PL123456789', licenseExpiry: new Date('2028-01-15'), licenseCategories: ['C', 'CE'], adrCertificates: ['ADR 1-9'], medicalExpiry: new Date('2025-06-15') },
    { firstName: 'Piotr', lastName: 'Nowak', licenseNumber: 'PL987654321', licenseExpiry: new Date('2027-08-20'), licenseCategories: ['C', 'CE', 'C1E'], adrCertificates: ['ADR 1-9', 'ADR Tanker'], medicalExpiry: new Date('2025-09-10') },
    { firstName: 'Andrzej', lastName: 'Wiśniewski', licenseNumber: 'PL456789123', licenseExpiry: new Date('2028-03-10'), licenseCategories: ['C', 'CE'], adrCertificates: [], medicalExpiry: new Date('2026-01-20') },
    { firstName: 'Tomasz', lastName: 'Wójcik', licenseNumber: 'PL789123456', licenseExpiry: new Date('2027-11-05'), licenseCategories: ['C', 'CE'], adrCertificates: ['ADR 1-9'], medicalExpiry: new Date('2025-12-01') },
    { firstName: 'Marek', lastName: 'Kamiński', licenseNumber: 'PL321654987', licenseExpiry: new Date('2028-05-22'), licenseCategories: ['C', 'CE', 'C1E'], adrCertificates: [], medicalExpiry: new Date('2026-03-15') },
  ]

  const createdDrivers = []
  for (const d of driversData) {
    const driver = await prisma.driver.create({
      data: {
        orgId: demoOrg.id,
        firstName: d.firstName,
        lastName: d.lastName,
        email: `${d.firstName.toLowerCase()}.${d.lastName.toLowerCase()}@emtruck.pl`,
        phone: `+48 5${Math.floor(Math.random() * 90000000 + 10000000)}`,
        licenseNumber: d.licenseNumber,
        licenseExpiry: d.licenseExpiry,
        licenseCategories: d.licenseCategories,
        adrCertificates: d.adrCertificates,
        medicalExpiry: d.medicalExpiry,
        isAvailable: true,
        hireDate: new Date('2023-01-15'),
      },
    })
    createdDrivers.push(driver)
  }
  console.log(`✅ Created ${vehiclesData.length} vehicles and ${driversData.length} drivers`)

  // ============================================================
  // LOADS / ORDERS (Combined LoadFlow + AI Freight Manager)
  // ============================================================
  const loadsData = [
    {
      reference: 'LD-2024-001234',
      orderNumber: 'ORD-2024-001234',
      shipperOrgId: createdClients[0].id, // IKEA
      brokerOrgId: demoOrg.id,
      carrierOrgId: createdCarriers[0].id, // TransPolska
      status: LoadStatus.DELIVERED,
      carrierResponse: CarrierResponse.ACCEPTED,
      originCity: 'Radomsko',
      originState: 'Łódzkie',
      destCity: 'Hannover',
      destState: 'Niedersachsen',
      destCountry: 'DE',
      pickupAt: new Date('2024-11-15T08:00:00'),
      deliverBy: new Date('2024-11-15T18:00:00'),
      commodity: 'Furniture components',
      equipmentType: EquipmentType.DRY_VAN,
      weightLbs: 22000,
      declaredValueCents: 15000000, // 150,000 PLN
      offeredRateCents: 450000, // 4,500 PLN
      orderSource: OrderSource.MANUAL,
      loadType: LoadType.FTL,
      distanceKm: 680,
      estimatedDurationHours: 9,
      clientRateCents: 520000,
      carrierRateCents: 450000,
      fuelCostCents: 85000,
      tollCostCents: 45000,
      emptyKmCostCents: 12000,
      marginAmountCents: 28000,
      marginPct: 5.4,
      notes: 'Kompletna ładowność. Płytki drewniane na paletach.',
      createdById: demoUser.id,
    },
    {
      reference: 'LD-2024-001235',
      orderNumber: 'ORD-2024-001235',
      shipperOrgId: createdClients[1].id, // ArcelorMittal
      brokerOrgId: demoOrg.id,
      carrierOrgId: createdCarriers[1].id, // EuroCarrier
      status: LoadStatus.IN_TRANSIT,
      carrierResponse: CarrierResponse.ACCEPTED,
      originCity: 'Dąbrowa Górnicza',
      originState: 'Śląskie',
      destCity: 'Duisburg',
      destState: 'Nordrhein-Westfalen',
      destCountry: 'DE',
      pickupAt: new Date('2024-12-10T06:00:00'),
      deliverBy: new Date('2024-12-10T16:00:00'),
      commodity: 'Steel coils',
      equipmentType: EquipmentType.FLATBED,
      weightLbs: 24500,
      declaredValueCents: 30000000,
      offeredRateCents: 380000,
      orderSource: OrderSource.CLIENT_PORTAL,
      loadType: LoadType.FTL,
      distanceKm: 520,
      estimatedDurationHours: 7.5,
      clientRateCents: 440000,
      carrierRateCents: 380000,
      fuelCostCents: 72000,
      tollCostCents: 38000,
      emptyKmCostCents: 8000,
      marginAmountCents: 20000,
      marginPct: 4.5,
      notes: 'Cewki stalowe - wymaga ścinania łańcuchami. ADR nie wymagane.',
      createdById: demoUser.id,
    },
    {
      reference: 'LD-2024-001236',
      orderNumber: 'ORD-2024-001236',
      shipperOrgId: createdClients[2].id, // Lidl
      brokerOrgId: demoOrg.id,
      carrierOrgId: createdCarriers[0].id, // TransPolska
      status: LoadStatus.RATE_CONFIRMED,
      carrierResponse: CarrierResponse.ACCEPTED,
      originCity: 'Janki',
      originState: 'Mazowieckie',
      destCity: 'Berlin',
      destState: 'Berlin',
      destCountry: 'DE',
      pickupAt: new Date('2024-12-12T05:00:00'),
      deliverBy: new Date('2024-12-12T13:00:00'),
      commodity: 'Frozen food',
      equipmentType: EquipmentType.REEFER,
      weightLbs: 21000,
      declaredValueCents: 8000000,
      offeredRateCents: 320000,
      orderSource: OrderSource.EMAIL_PARSED,
      loadType: LoadType.FTL,
      distanceKm: 580,
      estimatedDurationHours: 8,
      clientRateCents: 380000,
      carrierRateCents: 320000,
      fuelCostCents: 78000,
      tollCostCents: 42000,
      emptyKmCostCents: 10000,
      marginAmountCents: 30000,
      marginPct: 7.9,
      notes: 'Łańcuch chłodu -18°C. Monitoring temperatury wymagany.',
      createdById: demoUser.id,
    },
    {
      reference: 'LD-2024-001237',
      orderNumber: 'ORD-2024-001237',
      shipperOrgId: createdClients[3].id, // ORLEN
      brokerOrgId: demoOrg.id,
      carrierOrgId: createdCarriers[2].id, // Baltic Logistics
      status: LoadStatus.CARRIER_ASSIGNED,
      carrierResponse: CarrierResponse.PENDING,
      originCity: 'Płock',
      originState: 'Mazowieckie',
      destCity: 'Szczecin',
      destState: 'Zachodniopomorskie',
      pickupAt: new Date('2024-12-15T07:00:00'),
      deliverBy: new Date('2024-12-15T15:00:00'),
      commodity: 'Chemical additives',
      equipmentType: EquipmentType.DRY_VAN,
      weightLbs: 18000,
      declaredValueCents: 5000000,
      offeredRateCents: 220000,
      orderSource: OrderSource.FREIGHT_EXCHANGE,
      loadType: LoadType.FTL,
      distanceKm: 420,
      estimatedDurationHours: 6,
      clientRateCents: 260000,
      carrierRateCents: 220000,
      fuelCostCents: 55000,
      tollCostCents: 25000,
      emptyKmCostCents: 8000,
      marginAmountCents: 15000,
      marginPct: 5.8,
      notes: 'Produkty chemiczne - wymaga ADR. Przewoźnik musi mieć uprawnienia.',
      createdById: demoUser.id,
    },
    {
      reference: 'LD-2024-001238',
      orderNumber: 'ORD-2024-001238',
      shipperOrgId: createdClients[4].id, // Vox
      brokerOrgId: demoOrg.id,
      status: LoadStatus.POSTED,
      carrierResponse: CarrierResponse.PENDING,
      originCity: 'Bydgoszcz',
      originState: 'Kujawsko-Pomorskie',
      destCity: 'Poznań',
      destState: 'Wielkopolskie',
      pickupAt: new Date('2024-12-18T08:00:00'),
      deliverBy: new Date('2024-12-18T14:00:00'),
      commodity: 'Furniture',
      equipmentType: EquipmentType.CURTAINSIDE,
      weightLbs: 15000,
      declaredValueCents: 3000000,
      offeredRateCents: 180000,
      orderSource: OrderSource.RETURN_LOAD,
      loadType: LoadType.FTL,
      distanceKm: 180,
      estimatedDurationHours: 3,
      clientRateCents: 210000,
      carrierRateCents: 180000,
      fuelCostCents: 25000,
      tollCostCents: 15000,
      emptyKmCostCents: 0, // Return load
      marginAmountCents: 30000,
      marginPct: 14.3,
      notes: 'Powrót z Berlina - ładunek powrotny. Optymalizacja pustego przebiegu.',
      createdById: demoUser.id,
    },
  ]

  const createdLoads = []
  for (const l of loadsData) {
    const load = await prisma.load.create({
      data: {
        orgId: demoOrg.id,
        reference: l.reference,
        orderNumber: l.orderNumber,
        shipperOrgId: l.shipperOrgId,
        brokerOrgId: l.brokerOrgId,
        carrierOrgId: l.carrierOrgId,
        status: l.status,
        carrierResponse: l.carrierResponse,
        originCity: l.originCity,
        originState: l.originState,
        destCity: l.destCity,
        destState: l.destState,
        destCountry: l.destCountry || 'PL',
        pickupAt: l.pickupAt,
        deliverBy: l.deliverBy,
        commodity: l.commodity,
        equipmentType: l.equipmentType,
        weightLbs: l.weightLbs,
        declaredValueCents: l.declaredValueCents,
        offeredRateCents: l.offeredRateCents,
        orderSource: l.orderSource,
        loadType: l.loadType,
        distanceKm: l.distanceKm,
        estimatedDurationHours: l.estimatedDurationHours,
        clientRateCents: l.clientRateCents,
        carrierRateCents: l.carrierRateCents,
        fuelCostCents: l.fuelCostCents,
        tollCostCents: l.tollCostCents,
        emptyKmCostCents: l.emptyKmCostCents,
        marginAmountCents: l.marginAmountCents,
        marginPct: l.marginPct,
        notes: l.notes,
        createdById: l.createdById,
      },
    })
    createdLoads.push(load)

    // Create rate confirmation for confirmed loads
    if (l.status !== LoadStatus.POSTED && l.status !== LoadStatus.CARRIER_ASSIGNED) {
      await prisma.rateConfirmation.create({
        data: {
          loadId: load.id,
          version: 1,
          baseRateCents: l.carrierRateCents!,
          accessorials: [],
          totalRateCents: l.carrierRateCents!,
          status: RateStatus.CONFIRMED,
          carrierOrgId: l.carrierOrgId!,
          createdById: demoUser.id,
        },
      })
    }
  }
  console.log(`✅ Created ${loadsData.length} loads/orders`)

  // ============================================================
  // COMPLIANCE FLAGS (LoadFlow) - for demo
  // ============================================================
  // Add compliance flags for problematic carrier
  const problematicLoad = createdLoads[3] // ORLEN load with Baltic Logistics (expiring insurance)
  if (problematicLoad) {
    await prisma.complianceFlag.create({
      data: {
        loadId: problematicLoad.id,
        carrierOrgId: createdCarriers[2].id,
        code: 'INSURANCE_EXPIRING_SOON',
        severity: FlagSeverity.WARNING,
        message: 'Carrier insurance expires on 2024-12-20 (within 30 days)',
        status: FlagStatus.OPEN,
      },
    })
  }

  // Add blocking flags for revoked carrier (if any load assigned)
  const revokedCarrierLoad = createdLoads.find(l => l.carrierOrgId === createdCarriers[3].id)
  if (revokedCarrierLoad) {
    await prisma.complianceFlag.createMany({
      data: [
        {
          loadId: revokedCarrierLoad.id,
          carrierOrgId: createdCarriers[3].id,
          code: 'AUTHORITY_REVOKED',
          severity: FlagSeverity.BLOCKING,
          message: 'Carrier operating authority has been REVOKED',
          status: FlagStatus.OPEN,
        },
        {
          loadId: revokedCarrierLoad.id,
          carrierOrgId: createdCarriers[3].id,
          code: 'INSURANCE_EXPIRED',
          severity: FlagSeverity.BLOCKING,
          message: 'Carrier insurance expired on 2023-12-31',
          status: FlagStatus.OPEN,
        },
      ],
    })
  }
  console.log(`✅ Created compliance flags`)

  // ============================================================
  // ASSIGNMENTS (Dispatch Calendar)
  // ============================================================
  const assignmentsData = [
    { vehicleId: createdVehicles[0].id, driverId: createdDrivers[0].id, orderId: createdLoads[0].id, startDate: new Date('2024-11-15T06:00:00'), endDate: new Date('2024-11-15T20:00:00'), status: AssignmentStatus.COMPLETED },
    { vehicleId: createdVehicles[1].id, driverId: createdDrivers[1].id, orderId: createdLoads[1].id, startDate: new Date('2024-12-10T04:00:00'), endDate: new Date('2024-12-10T18:00:00'), status: AssignmentStatus.ACTIVE },
    { vehicleId: createdVehicles[2].id, driverId: createdDrivers[2].id, orderId: createdLoads[2].id, startDate: new Date('2024-12-12T03:00:00'), endDate: new Date('2024-12-12T15:00:00'), status: AssignmentStatus.PLANNED },
    { vehicleId: createdVehicles[3].id, driverId: createdDrivers[3].id, orderId: createdLoads[3].id, startDate: new Date('2024-12-15T05:00:00'), endDate: new Date('2024-12-15T17:00:00'), status: AssignmentStatus.PLANNED },
    { vehicleId: createdVehicles[4].id, driverId: createdDrivers[4].id, startDate: new Date('2024-12-14T08:00:00'), endDate: new Date('2024-12-14T16:00:00'), status: AssignmentStatus.PLANNED, notes: 'Wolny pojazd - dostępny na ładunki powrotne' },
  ]

  for (const a of assignmentsData) {
    await prisma.assignment.create({
      data: {
        orgId: demoOrg.id,
        vehicleId: a.vehicleId,
        driverId: a.driverId,
        orderId: a.orderId,
        startDate: a.startDate,
        endDate: a.endDate,
        status: a.status,
        notes: a.notes,
        createdById: demoUser.id,
      },
    })
  }
  console.log(`✅ Created ${assignmentsData.length} assignments`)

  // ============================================================
  // DEALS PIPELINE (CRM)
  // ============================================================
  const dealsData = [
    { clientId: createdClients[0].id, title: 'IKEA - Kontrakt roczny 2025', description: 'Rozenegocjowanie stawek na rok 2025. Obecny kontrakt kończy się 31.01.2025.', stage: DealStage.NEGOTIATION, probability: 75, valueCents: 240000000, expectedCloseDate: new Date('2025-01-15'), source: 'Renewal', assignedToId: demoUser.id, createdById: demoUser.id },
    { clientId: createdClients[1].id, title: 'ArcelorMittal - Nowa trasa do Włoch', description: 'Oferta na transport stalowych profilów do Włoch (Milano, Torino).', stage: DealStage.PROPOSAL, probability: 50, valueCents: 180000000, expectedCloseDate: new Date('2025-02-28'), source: 'Inbound', assignedToId: demoUser.id, createdById: demoUser.id },
    { clientId: createdClients[2].id, title: 'Lidl - Rozszerzenie o nowe magazyny', description: 'Dodatkowe trasy do nowych centrów dystrybucyjnych w Polsce.', stage: DealStage.QUALIFIED, probability: 35, valueCents: 120000000, expectedCloseDate: new Date('2025-03-31'), source: 'Referral', assignedToId: demoUser.id, createdById: demoUser.id },
    { clientId: createdClients[3].id, title: 'ORLEN - Transport produktów petrochemicznych', description: 'Nowy kontrakt na transport ADR. Wymaga certyfikowania kierowców.', stage: DealStage.NEW, probability: 15, valueCents: 90000000, expectedCloseDate: new Date('2025-04-30'), source: 'Cold outreach', assignedToId: demoUser.id, createdById: demoUser.id },
    { clientId: createdClients[4].id, title: 'Vox - Transport do Niemiec i Francji', description: 'Regularne trasy do magazynów wBerlin, Paryż, Lion.', stage: DealStage.WON, probability: 100, valueCents: 60000000, expectedCloseDate: new Date('2024-11-01'), actualCloseDate: new Date('2024-11-15'), source: 'Existing client', assignedToId: demoUser.id, createdById: demoUser.id },
    { clientId: createdClients[0].id, title: 'IKEA - Transport opakowań', description: 'Dodatkowy transport opakowań kartonowych z Polski do Szwecji.', stage: DealStage.LOST, probability: 0, valueCents: 45000000, expectedCloseDate: new Date('2024-10-31'), actualCloseDate: new Date('2024-10-15'), lostReason: 'Klient wybrał konkurenta z niższą stawką', source: 'Cross-sell', assignedToId: demoUser.id, createdById: demoUser.id },
  ]

  const createdDeals = []
  for (const d of dealsData) {
    const deal = await prisma.deal.create({
      data: {
        orgId: demoOrg.id,
        ...d,
      },
    })
    createdDeals.push(deal)

    // Add activities for each deal
    await prisma.activity.createMany({
      data: [
        {
          orgId: demoOrg.id,
          type: ActivityType.MEETING,
          subject: `Spotkanie kick-off: ${d.title}`,
          description: 'Pierwsze spotkanie z klientem, omówienie potrzeb i wymagań.',
          occurredAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          dealId: deal.id,
          clientId: d.clientId,
          userId: demoUser.id,
        },
        {
          orgId: demoOrg.id,
          type: ActivityType.CALL,
          subject: `Telefon do ${d.clientId}: follow-up po spotkaniu`,
          description: 'Omówienie szczegółów oferty, ustalenie terminu przesłania propozycji.',
          occurredAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
          dealId: deal.id,
          clientId: d.clientId,
          userId: demoUser.id,
        },
        {
          orgId: demoOrg.id,
          type: ActivityType.PROPOSAL_SENT,
          subject: `Wysłano ofertę: ${d.title}`,
          description: 'Przesłano propozycję handlową z kalkulacją stawek i warunków.',
          occurredAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
          dealId: deal.id,
          clientId: d.clientId,
          userId: demoUser.id,
        },
      ],
    })
  }
  console.log(`✅ Created ${dealsData.length} deals with activities`)

  // ============================================================
  // TASKS (CRM Follow-ups)
  // ============================================================
  const tasksData = [
    { dealId: createdDeals[0].id, type: TaskType.CALL, title: 'Zadzwon do IKEA - negocjacja stawek', description: 'Ostateczne ustalenie stawek na Q1 2025', status: TaskStatus.PENDING, priority: TaskPriority.URGENT, dueDate: new Date('2024-12-20'), assignedToId: demoUser.id, createdById: demoUser.id },
    { dealId: createdDeals[1].id, type: TaskType.EMAIL, title: 'Wyślij ofertę do ArcelorMittal', description: 'Przygotuj i wyślij propozycję handlową na trasę do Włoch', status: TaskStatus.IN_PROGRESS, priority: TaskPriority.HIGH, dueDate: new Date('2024-12-22'), assignedToId: demoUser.id, createdById: demoUser.id },
    { dealId: createdDeals[2].id, type: TaskType.MEETING, title: 'Spotkanie z Lidl - nowe magazyny', description: 'Prezentacja możliwości obsługi nowych centrów dystrybucyjnych', status: TaskStatus.PENDING, priority: TaskPriority.MEDIUM, dueDate: new Date('2025-01-10'), assignedToId: demoUser.id, createdById: demoUser.id },
    { dealId: createdDeals[3].id, type: TaskType.FOLLOW_UP, title: 'Follow-up ORLEN - certyfikaty ADR', description: 'Sprawdź status certyfikacji kierowców na ADR', status: TaskStatus.PENDING, priority: TaskPriority.HIGH, dueDate: new Date('2024-12-25'), assignedToId: demoUser.id, createdById: demoUser.id },
    { clientId: createdClients[0].id, type: TaskType.DOCUMENT, title: 'Przygotuj umowę roczną IKEA 2025', description: 'Sporządź projekt umowy na podstawie uzgodnionych stawek', status: TaskStatus.PENDING, priority: TaskPriority.URGENT, dueDate: new Date('2025-01-10'), assignedToId: demoUser.id, createdById: demoUser.id },
    { orderId: createdLoads[1].id, type: TaskType.CALL, title: 'Sprawdź status ładunku LD-2024-001235', description: 'Kontakt z kierowcą - potwierdź ETA w Duisburgu', status: TaskStatus.PENDING, priority: TaskPriority.URGENT, dueDate: new Date(), assignedToId: demoUser.id, createdById: demoUser.id },
    { type: TaskType.OTHER, title: 'Przegląd floty - terminy przeglądów', description: 'Sprawdź terminy przeglądów technicznych i ubezpieczeń OC/AC', status: TaskStatus.PENDING, priority: TaskPriority.MEDIUM, dueDate: new Date('2024-12-31'), assignedToId: demoUser.id, createdById: demoUser.id },
  ]

  for (const t of tasksData) {
    await prisma.task.create({
      data: {
        orgId: demoOrg.id,
        ...t,
      },
    })
  }
  console.log(`✅ Created ${tasksData.length} tasks`)

  // ============================================================
  // INVOICES (Finance)
  // ============================================================
  const invoicesData = [
    { number: 'FV/2024/11/001', type: InvoiceType.SALES, status: InvoiceStatus.PAID, clientId: createdClients[0].id, orderId: createdLoads[0].id, currency: 'PLN', netAmountCents: 520000, vatAmountCents: 119600, grossAmountCents: 639600, vatRate: 23, issueDate: new Date('2024-11-15'), dueDate: new Date('2024-12-30'), paidDate: new Date('2024-12-10'), ksefStatus: KsefStatus.ACCEPTED, createdById: demoUser.id },
    { number: 'FV/2024/11/002', type: InvoiceType.SALES, status: InvoiceStatus.SENT, clientId: createdClients[1].id, orderId: createdLoads[1].id, currency: 'PLN', netAmountCents: 440000, vatAmountCents: 101200, grossAmountCents: 541200, vatRate: 23, issueDate: new Date('2024-12-10'), dueDate: new Date('2025-01-09'), ksefStatus: KsefStatus.PENDING, createdById: demoUser.id },
    { number: 'FV/2024/11/003', type: InvoiceType.SALES, status: InvoiceStatus.DRAFT, clientId: createdClients[2].id, orderId: createdLoads[2].id, currency: 'PLN', netAmountCents: 380000, vatAmountCents: 87400, grossAmountCents: 467400, vatRate: 23, issueDate: new Date('2024-12-12'), dueDate: new Date('2025-01-11'), ksefStatus: KsefStatus.NOT_SENT, createdById: demoUser.id },
    { number: 'FV/2024/11/004', type: InvoiceType.PURCHASE, status: InvoiceStatus.PAID, carrierId: await prisma.carrier.findFirst({ where: { orgId: demoOrg.id } }).then(c => c!.id), orderId: createdLoads[0].id, currency: 'PLN', netAmountCents: 450000, vatAmountCents: 103500, grossAmountCents: 553500, vatRate: 23, issueDate: new Date('2024-11-20'), dueDate: new Date('2024-12-20'), paidDate: new Date('2024-12-15'), createdById: demoUser.id },
  ]

  for (const inv of invoicesData) {
    await prisma.invoice.create({
      data: {
        orgId: demoOrg.id,
        ...inv,
      },
    })
  }
  console.log(`✅ Created ${invoicesData.length} invoices`)

  // ============================================================
  // ROUTES (OSRM)
  // ============================================================================
  const routesData = [
    { orderId: createdLoads[0].id, name: 'Radomsko → Hannover', points: [{ lat: 51.06, lng: 19.45, city: 'Radomsko', stopOrder: 1, type: 'pickup' }, { lat: 52.38, lng: 9.73, city: 'Hannover', stopOrder: 2, type: 'delivery' }], geometry: { type: 'LineString', coordinates: [[19.45, 51.06], [9.73, 52.38]] }, distanceKm: 680, durationHours: 9, tollCostCents: 45000, fuelCostCents: 85000, totalCostCents: 130000, isOptimized: true, createdById: demoUser.id },
    { orderId: createdLoads[1].id, name: 'Dąbrowa Górnicza → Duisburg', points: [{ lat: 50.32, lng: 19.20, city: 'Dąbrowa Górnicza', stopOrder: 1, type: 'pickup' }, { lat: 51.43, lng: 6.76, city: 'Duisburg', stopOrder: 2, type: 'delivery' }], geometry: { type: 'LineString', coordinates: [[19.20, 50.32], [6.76, 51.43]] }, distanceKm: 520, durationHours: 7.5, tollCostCents: 38000, fuelCostCents: 72000, totalCostCents: 110000, isOptimized: true, createdById: demoUser.id },
  ]

  for (const r of routesData) {
    await prisma.route.create({
      data: {
        orgId: demoOrg.id,
        ...r,
      },
    })
  }
  console.log(`✅ Created ${routesData.length} routes`)

  // ============================================================
  // LEAD GEN (Path C)
  // ============================================================================
  const leadsData = [
    { source: LeadSource.LINKEDIN, companyName: 'DHL Supply Chain Poland', companyDomain: 'dhl.com', companyLinkedIn: 'linkedin.com/company/dhl-supply-chain-poland', industry: 'Logistics & Transportation', employeeCount: 5000, revenueRange: '1B+', location: 'Warszawa', country: 'PL', contactName: 'Anna Kowalska', contactTitle: 'Procurement Manager', contactEmail: 'anna.kowalska@dhl.com', contactLinkedIn: 'linkedin.com/in/anna-kowalska-dhl', status: LeadStatus.QUALIFIED, score: 85, icpFit: 'high', intentSignals: ['viewed_pricing_page', 'downloaded_case_study'], technographics: ['SAP TM', 'Project44'], assignedToId: demoUser.id },
    { source: LeadSource.APOLLO, companyName: 'DB Schenker Polska', companyDomain: 'dbschenker.com', industry: 'Logistics & Transportation', employeeCount: 3000, revenueRange: '500M-1B', location: 'Warszawa', country: 'PL', contactName: 'Piotr Nowak', contactTitle: 'Head of Road Freight', contactEmail: 'piotr.nowak@dbschenker.com', status: LeadStatus.CONTACTED, score: 78, icpFit: 'high', intentSignals: ['requested_demo'], assignedToId: demoUser.id },
    { source: LeadSource.GOOGLE_MAPS, companyName: 'Kuehne+Nagel Sp. z o.o.', companyDomain: 'kuehne-nagel.com', industry: 'Logistics & Transportation', employeeCount: 2000, revenueRange: '100M-500M', location: 'Poznań', country: 'PL', contactName: 'Katarzyna Wiśniewska', contactTitle: 'Transport Manager', contactEmail: 'katarzyna.wisniewska@kuehne-nagel.com', status: LeadStatus.NEW, score: 72, icpFit: 'medium', assignedToId: demoUser.id },
    { source: LeadSource.REFERRAL, companyName: 'Raben Group', companyDomain: 'rabengroup.com', industry: 'Logistics & Transportation', employeeCount: 1500, revenueRange: '100M-500M', location: 'Łódź', country: 'PL', contactName: 'Marek Kowalczyk', contactTitle: 'Operations Director', contactEmail: 'marek.kowalczyk@rabengroup.com', status: LeadStatus.MEETING_BOOKED, score: 90, icpFit: 'high', intentSignals: ['referred_by_client', 'requested_proposal'], assignedToId: demoUser.id },
    { source: LeadSource.COLD_OUTREACH, companyName: 'Gefco Poland', companyDomain: 'gefco.net', industry: 'Automotive Logistics', employeeCount: 800, revenueRange: '100M-500M', location: 'Wrocław', country: 'PL', contactName: 'Tomasz Lewandowski', contactTitle: 'Logistics Coordinator', contactEmail: 'tomasz.lewandowski@gefco.net', status: LeadStatus.RESPONDED, score: 65, icpFit: 'medium', intentSignals: ['replied_to_email'], assignedToId: demoUser.id },
    { source: LeadSource.FREIGHT_EXCHANGE, companyName: 'Local Carrier Sp. z o.o.', companyDomain: 'localcarrier.pl', industry: 'Transport', employeeCount: 50, revenueRange: '10M-50M', location: 'Katowice', country: 'PL', contactName: 'Jan Mazur', contactTitle: 'Owner', contactEmail: 'jan.mazur@localcarrier.pl', status: LeadStatus.CONVERTED, score: 80, icpFit: 'high', assignedToId: demoUser.id },
  ]

  for (const l of leadsData) {
    await prisma.lead.create({
      data: {
        orgId: demoOrg.id,
        ...l,
      },
    })
  }
  console.log(`✅ Created ${leadsData.length} leads`)

  // Email templates for outreach
  const templatesData = [
    { name: 'Cold Email - Intro', subject: '{{firstName}}, czy {{companyName}} szuka partnera transportowego FTL?', bodyHtml: '<p>Cześć {{firstName}},</p><p>Widzę, że {{companyName}} rozwijają operacje transportowe w Polsce i Europie.</p><p>Pomagamy firmom takich jak IKEA, ArcelorMittal czy Lidl w optymalizacji kosztów FTL o 15-20% dzięki AI-powered dispatchowi i automatycznemu matchowaniu przewoźników.</p><p>Czy masz 15 minut na krótki call w tym tygodniu?</p><p>Pozdrawiam,<br>{{senderName}}</p>', bodyText: 'Cześć {{firstName}},\n\nWidzę, że {{companyName}} rozwijają operacje transportowe w Polsce i Europie.\n\nPomagamy firmom takich jak IKEA, ArcelorMittal czy Lidl w optymalizacji kosztów FTL o 15-20% dzięki AI-powered dispatchowi i automatycznemu matchowaniu przewoźników.\n\nCzy masz 15 minut na krótki call w tym tygodniu?\n\nPozdrawiam,\n{{senderName}}', variables: ['firstName', 'companyName', 'senderName'], category: 'cold' },
    { name: 'Follow-up - Value', subject: 'Re: {{firstName}} - case study IKEA (oszczędność 18% na FTL)', bodyHtml: '<p>Cześć {{firstName}},</p><p>Przykładowo - dla IKEA Industry Poland zredukowaliśmy koszty transportu FTL Polska-Niemcy o 18% w pierwszym kwartale współpracy.</p><p>Kluczem było: automatyczne wyszukiwanie ładunków powrotnych + AI matchowanie przewoźników z compliance gate.</p><p>Chcesz zobaczyć jak to działa na Twoich trasach?</p><p>Pozdrawiam,<br>{{senderName}}</p>', bodyText: 'Cześć {{firstName}},\n\nPrzykładowo - dla IKEA Industry Poland zredukowaliśmy koszty transportu FTL Polska-Niemcy o 18% w pierwszym kwartale współpracy.\n\nKluczem było: automatyczne wyszukiwanie ładunków powrotnych + AI matchowanie przewoźników z compliance gate.\n\nChcesz zobaczyć jak to działa na Twoich trasach?\n\nPozdrawiam,\n{{senderName}}', variables: ['firstName', 'senderName'], category: 'follow_up' },
    { name: 'Meeting Request', subject: 'Demo AI Freight Manager - {{companyName}}', bodyHtml: '<p>Cześć {{firstName}},</p><p>Jak obiecywałem - przesyłam link do kalendarza na 20-minutową demo:</p><p><a href="{{calendlyLink}}">Zarezerwuj termin</a></p><p>Pokazuję na żywo:<br>• Kalkulator marży w czasie rzeczywistym<br>• AI Carrier Matcher (top 3 przewoźników w 30 sekund)<br>• Compliance Gate (blokada nielegalnych przewoźników)<br>• Kanban ofert i kalendarz floty</p><p>Do usłyszenia!<br>{{senderName}}</p>', bodyText: 'Cześć {{firstName}},\n\nJak obiecywałem - przesyłam link do kalendarza na 20-minutową demo:\n{{calendlyLink}}\n\nPokazuję na żywo:\n• Kalkulator marży w czasie rzeczywistym\n• AI Carrier Matcher (top 3 przewoźników w 30 sekund)\n• Compliance Gate (blokada nielegalnych przewoźników)\n• Kanban ofert i kalendarz floty\n\nDo usłyszenia!\n{{senderName}}', variables: ['firstName', 'companyName', 'calendlyLink', 'senderName'], category: 'meeting_request' },
  ]

  for (const t of templatesData) {
    await prisma.emailTemplate.create({
      data: {
        orgId: demoOrg.id,
        ...t,
      },
    })
  }
  console.log(`✅ Created ${templatesData.length} email templates`)

  // ============================================================
  // AI USAGE TRACKING
  // ============================================================================
  const aiUsageData = [
    { orgId: demoOrg.id, userId: demoUser.id, model: 'qwen2.5:7b', provider: 'ollama', operation: 'EMAIL_PARSE', inputTokens: 1200, outputTokens: 400, costCents: 0, latencyMs: 1200, success: true },
    { orgId: demoOrg.id, userId: demoUser.id, model: 'qwen2.5:7b', provider: 'ollama', operation: 'CARRIER_MATCH', inputTokens: 800, outputTokens: 300, costCents: 0, latencyMs: 800, success: true },
    { orgId: demoOrg.id, userId: demoUser.id, model: 'llama3.1:8b', provider: 'ollama', operation: 'RATE_NEGOTIATE', inputTokens: 1500, outputTokens: 600, costCents: 0, latencyMs: 2100, success: true },
    { orgId: demoOrg.id, userId: demoUser.id, model: 'mixtral:8x7b', provider: 'groq', operation: 'LOAD_HUNT', inputTokens: 2000, outputTokens: 500, costCents: 5, latencyMs: 450, success: true },
  ]

  for (const a of aiUsageData) {
    await prisma.aiUsage.create({
      data: a,
    })
  }
  console.log(`✅ Created ${aiUsageData.length} AI usage records`)

  // ============================================================
  // NOTIFICATIONS
  // ============================================================================
  const notificationsData = [
    { orgId: demoOrg.id, userId: demoUser.id, type: NotificationType.ORDER_STATUS_CHANGED, title: 'Zlecenie LD-2024-001235 w transporcie', message: 'Kierowca Piotr Nowak potwierdził pobranie ładunku w Dąbrowie Górniczej. ETA w Duisburgu: 16:00.', data: { loadId: createdLoads[1].id } },
    { orgId: demoOrg.id, userId: demoUser.id, type: NotificationType.COMPLIANCE_FLAG, title: 'Ostrzeżenie compliance: Baltic Logistics', message: 'Ubezpieczenie przewoźnika wygasa 2024-12-20. Zalecamy kontakt w sprawie odnowienia przed nowymi zleceniami.', data: { carrierOrgId: createdCarriers[2].id, flagCode: 'INSURANCE_EXPIRING_SOON' } },
    { orgId: demoOrg.id, userId: demoUser.id, type: NotificationType.TASK_DUE, title: 'Zadanie do dzisiaj: Sprawdź status ładunku LD-2024-001235', message: 'Kontakt z kierowcą - potwierdź ETA w Duisburgu', data: { taskId: 'task-1' } },
    { orgId: demoOrg.id, userId: demoUser.id, type: NotificationType.DEAL_STAGE_CHANGED, title: 'Oferta "IKEA - Kontrakt roczny 2025" przesunięta do NEGOTIATION', message: 'Klient zaakceptował propozycję stawek, rozpoczynamy negocjacje szczegółów umowy.', data: { dealId: createdDeals[0].id } },
  ]

  for (const n of notificationsData) {
    await prisma.notification.create({
      data: n,
    })
  }
  console.log(`✅ Created ${notificationsData.length} notifications`)

  // ============================================================
  // AUDIT LOGS (LoadFlow)
  // ============================================================================
  const auditLogsData = [
    { actorUserId: demoUser.id, actorEmail: demoUser.email, actorName: demoUser.name, actorOrgId: demoOrg.id, action: 'load.create', entityType: 'Load', entityId: createdLoads[0].id, loadId: createdLoads[0].id, outcome: AuditOutcome.ALLOWED, permission: 'load.create', fromStatus: null, toStatus: LoadStatus.POSTED, summary: 'Created load LD-2024-001234 for IKEA Industry Poland', ip: '127.0.0.1', method: 'POST', path: '/api/v1/loads' },
    { actorUserId: demoUser.id, actorEmail: demoUser.email, actorName: demoUser.name, actorOrgId: demoOrg.id, action: 'load.assign_carrier', entityType: 'Load', entityId: createdLoads[0].id, loadId: createdLoads[0].id, outcome: AuditOutcome.ALLOWED, permission: 'load.assign_carrier', fromStatus: LoadStatus.POSTED, toStatus: LoadStatus.CARRIER_ASSIGNED, summary: 'Assigned carrier TransPolska to load LD-2024-001234', ip: '127.0.0.1', method: 'POST', path: '/api/v1/loads/LD-2024-001234/assign' },
    { actorUserId: demoUser.id, actorEmail: demoUser.email, actorName: demoUser.name, actorOrgId: demoOrg.id, action: 'rate.confirm', entityType: 'RateConfirmation', entityId: 'rate-1', loadId: createdLoads[0].id, outcome: AuditOutcome.ALLOWED, permission: 'rate.confirm', fromStatus: LoadStatus.CARRIER_ASSIGNED, toStatus: LoadStatus.RATE_CONFIRMED, summary: 'Confirmed rate 4500 PLN for load LD-2024-001234', ip: '127.0.0.1', method: 'POST', path: '/api/v1/loads/LD-2024-001234/rate' },
  ]

  for (const a of auditLogsData) {
    await prisma.auditLog.create({
      data: a,
    })
  }
  console.log(`✅ Created ${auditLogsData.length} audit logs`)

  console.log('🎉 Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })