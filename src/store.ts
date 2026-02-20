import { configureStore, combineReducers } from '@reduxjs/toolkit';
import inventoryReducer from './features/inventorySlice';

const rootReducer = combineReducers({
    inventory: inventoryReducer,
});

export const store = configureStore({
    reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
