import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

// Placeholder slice - will be expanded later
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TableState {
    sortColumn: string | null;
    sortDirection: 'asc' | 'desc' | null;
    filter: string;
}

const initialState: TableState = {
    sortColumn: null,
    sortDirection: null,
    filter: 'all',
};

export const tableSlice = createSlice({
    name: 'table',
    initialState,
    reducers: {
        setSort: (state, action: PayloadAction<{ column: string; direction: 'asc' | 'desc' | null }>) => {
            state.sortColumn = action.payload.column;
            state.sortDirection = action.payload.direction;
        },
        setFilter: (state, action: PayloadAction<string>) => {
            state.filter = action.payload;
        },
    },
});

export const { setSort, setFilter } = tableSlice.actions;

export const store = configureStore({
    reducer: {
        table: tableSlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
