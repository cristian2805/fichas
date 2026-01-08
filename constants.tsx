
import { Item, SyncStatus } from './types';

export const INITIAL_ITEMS: Item[] = [
  {
    id: '1',
    sku: 'SKU-24-001',
    name: 'Vestido Midi Lino',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQfrHn3Epas0gzKbVUBuN7LlFA04vDejWLndipi36QAGoAgV20c-Q8VaoOqaVJLsa5dyPh3t8wUuB37PGSUuor39_RIjw3EAT-spr9rugjR1lD-ITFpRE328PNsGzYy9m6e2zLNl-GJsuDH2QoXvRiKkUoJv8zDXx1ssC4rk7B9OHYPTHI0eloseUu2V2nnpLK1DGSbtEus1Jav1zHluv_j-tUrV42otkiXCFtxUOcYqfq4WTllrAUyvsxT3xmyu46RwXAoOXrRbv7',
    lastEdited: '2h',
    status: SyncStatus.SYNCED
  },
  {
    id: '2',
    sku: 'SKU-24-002',
    name: 'Pantalón Ancho',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYVGxwPebshVjP59DD6CCrg4JBM7gIwpRivMjqX0z-Kjc8xpzcLwAMGPcx_kOFxIMilaIVF-_RcPuQvmwA7lqnGBNbnYQg2-gYvRZ6M-3v6E2fKiRokGKmpAesPGMQLnwx05tSB3ccICS-UDv7AtOPDNAWf7taw5u29wJamlNNMvEwVqx2X1Kbav4VlTcFiAHeqg56R9aSN6e75tPODwcU5O6y4M93V6XwQYc1XjPJEJ8q2fjWhxWQRBCMmQWidfBR4-Jsye15H_l-',
    lastEdited: '5m',
    status: SyncStatus.SYNCING
  },
  {
    id: '3',
    sku: 'SKU-24-003',
    name: 'Blazer Oversize',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtLhx9K5AbYJz2EBpGNvUAHlEyCuQGPENZLqYW7tb3sFisniQoAl95mBegsOfth0Xvneu279e9JPSr8TNwqG9EMWI_9DqziB_uRcJo3Ka-fSwH5CbpV4XuF0Brlw3PTt6OBxKQovSWWwFjc6YwK6YIbN7wkQlHwPPx8ArVqnl23EymZpEDdcIg1MImC2LxLqwAq8rfIpRU0VsXGapcQyUcVhp4U3CZRJ6XAFNea2knHXAuXnKRvtyuUActRRbixDMFV0CTC0y0gWbj',
    lastEdited: '1d',
    status: SyncStatus.PENDING
  },
  {
    id: '4',
    sku: 'SKU-24-004',
    name: 'Camisa de Seda',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeL8D7Gpl5PEo6vloXqPhczW8yL3ABn7ovaHG1avU_ptiMQKrLA4ryk5BAkB7HuStafSNbcF5g7lO-wrO11Cp-89e5s1_Vyzp0ZxMiu5aaUyb5FDrakPJKVw9-XuOjFOF4S3zTsltDFv8v3gHiwWKhXtfqLboS7Pm5k8-D4nbiUnGfGnpc40LzsVBqA_9EfwQJT8RIGPp0tM7lM82DuVzUYKxv7aQUxIbtltHWNWl2QMq5SMBfGOja1IBA6QiwYwRBQ8c6jj9OW4c3',
    lastEdited: '3d',
    status: SyncStatus.ERROR
  },
  {
    id: '5',
    sku: 'SKU-24-005',
    name: 'Falda Plisada Midi',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_xCNjuQpshUi-NSVVF3dNKP3lS-K2pMDnFOTnlPel9Ni6rpmCIYZHlk_K2GUPN0nNCE9xsCWHfKhpLWEDcmVMRlX73yafRGO4zgr14DBW6O2NxqAajeFP6k3G3LBC3pt0Q2iBg65k4871lkGc_Hg9r_1IVyhiZ9_Q_JUT6XVcaOWWlN_Bev2IqjCPDyw063lTzrlV9ykj14gCneOlkwMjIi-4m4V3ZQdz5dsQaOs1YkOxVNcN2ZODe7koBZAgJDodwvh1qOsoMwbw',
    lastEdited: '4h',
    status: SyncStatus.SYNCED
  },
  {
    id: '6',
    sku: 'SKU-24-006',
    name: 'Abrigo de Lana',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiI4t7C69fMFlD9S9DaCl9SdWt5ZPx_Q5NNeH2dGRMCdv2M7RxacV3DaC0kDXd-iEx9Krr_dSFQnvlvIFEvw-jy5VYkVgL6PXBRoamAokDTXNINvJfDHvGBZX1PU0-NGvyPVkbW8M733UOe7tRat3KN4cl9kOIclkPY30fMMGyJjqTdeKGR4TO2l88zT-2zvySHwUhbNv_VdpV1TYmGSD1rqY8r6ZU-pTe5LaUxvnj1vP_QEUcU8FVm5r10kOo40MUKVo7xXhR8jws',
    lastEdited: '1s',
    status: SyncStatus.SYNCED
  }
];
