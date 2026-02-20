import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Part, Transaction } from '../types';

// Use your computer's IP address so your phone can reach it
const API_URL = 'http://192.168.1.211:3001/inventory';

export interface InventoryState {
    parts: Part[];
    transactions: Transaction[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

const initialState: InventoryState = {
    parts: [],
    transactions: [],
    status: 'idle',
    error: null
};

// 1. Fetch data from central database
export const fetchInventory = createAsyncThunk('inventory/fetchInventory', async () => {
    const response = await axios.get(API_URL);
    return response.data;
});

// 2. Complex action: Update stock locally AND sync to server in one go
export const updatePartStock = createAsyncThunk(
    'inventory/updatePartStock',
    async ({ id, amount }: { id: number; amount: number }, { getState }) => {
        const state = (getState() as { inventory: InventoryState }).inventory;

        // Create new state based on current
        const newParts = state.parts.map(p => {
            if (p.id === id) {
                const newStock = Math.max(0, p.stockLevel + amount);
                let newStatus: 'In-Stock' | 'Low' | 'Out' = 'In-Stock';
                if (newStock === 0) newStatus = 'Out';
                else if (newStock < p.minThreshold) newStatus = 'Low';

                return { ...p, stockLevel: newStock, status: newStatus };
            }
            return p;
        });

        const changedPart = newParts.find(p => p.id === id);
        const newTransactions = [...state.transactions];

        if (changedPart && amount !== 0) {
            newTransactions.unshift({
                id: Math.random().toString(36).substring(7),
                partId: changedPart.id,
                partName: changedPart.name,
                type: amount > 0 ? 'RESTOCK' : 'USE',
                amount: Math.abs(amount),
                timestamp: new Date().toLocaleTimeString()
            });
        }

        const payload = {
            parts: newParts,
            transactions: newTransactions.slice(0, 20)
        };

        // Save to server
        await axios.put(API_URL, payload);
        return payload;
    }
);

const inventorySlice = createSlice({
    name: 'inventory',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchInventory.pending, (state) => {
                if (state.status === 'idle') state.status = 'loading';
            })
            .addCase(fetchInventory.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.parts = action.payload.parts;
                state.transactions = action.payload.transactions;
            })
            .addCase(fetchInventory.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch inventory';
            })
            .addCase(updatePartStock.fulfilled, (state, action) => {
                state.parts = action.payload.parts;
                state.transactions = action.payload.transactions;
            });
    }
});

export default inventorySlice.reducer;
