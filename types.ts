
export enum SyncStatus {
  SYNCED = 'SYNCED',
  SYNCING = 'SYNCING',
  PENDING = 'PENDING',
  ERROR = 'ERROR'
}

export interface Item {
  id: string;
  sku: string;
  name: string;
  imageUrl: string;
  lastEdited: string;
  status: SyncStatus;
}

export type FilterType = 'Todo' | 'Sincronizado' | 'Pendiente' | 'Errores';
