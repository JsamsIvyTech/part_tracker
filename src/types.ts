export interface Transaction {
    id: string;
    partId: number;
    partName: string;
    type: 'RESTOCK' | 'USE' | 'ADJUSTMENT';
    amount: number;
    timestamp: string;
}

export interface Part {
    id: number;
    name: string;
    stockLevel: number;
    minThreshold: number; // Part-specific safety Stock level
    status: 'In-Stock' | 'Low' | 'Out';
}
