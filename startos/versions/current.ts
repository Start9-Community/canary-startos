import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.4:1',
  releaseNotes: {
    en_US:
      'Transaction links to a local Mempool or Bitcoin Explorer open at an address your browser can reach.',
    es_ES:
      'Los enlaces de transacciones a un Mempool o Bitcoin Explorer local se abren en una dirección a la que tu navegador puede acceder.',
    de_DE:
      'Transaktionslinks zu einem lokalen Mempool oder Bitcoin Explorer öffnen sich unter einer Adresse, die dein Browser erreichen kann.',
    pl_PL:
      'Linki do transakcji w lokalnym Mempool lub Bitcoin Explorer otwierają się pod adresem, do którego przeglądarka ma dostęp.',
    fr_FR:
      "Les liens de transaction vers un Mempool ou un Bitcoin Explorer local s'ouvrent à une adresse que votre navigateur peut joindre.",
  },
  migrations: {},
})
