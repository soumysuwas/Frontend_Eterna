'use client';

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppDispatch, useAppSelector, setFilter } from "@/lib/store";

const TableFilters = () => {
    const dispatch = useAppDispatch();
    const currentFilter = useAppSelector((state) => state.table.filter);

    return (
        <div className="flex items-center justify-between py-4">
            <Tabs value={currentFilter} onValueChange={(val) => dispatch(setFilter(val))} className="w-[400px]">
                <TabsList>
                    <TabsTrigger value="all">All Tokens</TabsTrigger>
                    <TabsTrigger value="new">New Pairs</TabsTrigger>
                    <TabsTrigger value="final_stretch">Final Stretch</TabsTrigger>
                    <TabsTrigger value="migrated">Migrated</TabsTrigger>
                </TabsList>
            </Tabs>
        </div>
    );
};

export default TableFilters;
