// Structure multi-tenant statique
// Remplacée par MongoDB au Jour 13

export const STATIC_FARMS = [
  {
    _id:      'farm-001',
    name:     'Ferme Rosso',
    location: 'Rosso, Trarza',
    country:  'MR',
    userId:   '1',  // Ahmed
    sensors:  ['SN-TEST-001', 'SN-TEST-002'],
  },
  {
    _id:      'farm-002',
    name:     'Ferme Boghé',
    location: 'Boghé, Brakna',
    country:  'MR',
    userId:   '2',  // Fatima
    sensors:  ['SN-TEST-003'],
  },
]

export const STATIC_SENSORS = [
  {
    sensorId: 'SN-TEST-001',
    name:     'Zone A — Maïs',
    farmId:   'farm-001',
    userId:   '1',
    humidity:       67,
    temperature:    34.2,
    battery:        85,
    interpretation: 'OPTIMAL',
    lastSeen:       new Date().toISOString(),
  },
  {
    sensorId: 'SN-TEST-002',
    name:     'Zone B — Riz',
    farmId:   'farm-001',
    userId:   '1',
    humidity:       32,
    temperature:    36.1,
    battery:        62,
    interpretation: 'ALERTE',
    lastSeen:       new Date(Date.now() - 300000).toISOString(),
  },
  {
    sensorId: 'SN-TEST-003',
    name:     'Zone C — Maraîchage',
    farmId:   'farm-002',
    userId:   '2',
    humidity:       14,
    temperature:    38.5,
    battery:        41,
    interpretation: 'CRITIQUE',
    lastSeen:       new Date(Date.now() - 900000).toISOString(),
  },
]

// Fonction utilitaire — capteurs d'un utilisateur
export function getSensorsByUser(userId: string) {
  return STATIC_SENSORS.filter(s => s.userId === userId)
}

// Fonction utilitaire — fermes d'un utilisateur
export function getFarmsByUser(userId: string) {
  return STATIC_FARMS.filter(f => f.userId === userId)
}

// Résumé par utilisateur
export function getSummaryByUser(userId: string) {
  const sensors = getSensorsByUser(userId)
  return {
    total:     sensors.length,
    critiques: sensors.filter(s => s.interpretation === 'CRITIQUE').length,
    alertes:   sensors.filter(s => s.interpretation === 'ALERTE').length,
    optimaux:  sensors.filter(s => s.interpretation === 'OPTIMAL').length,
  }
}