export type TransactionType = "income" | "expense";
export interface Transaction {
    id: string;
    name: string;
    categoryId: string;
    type: TransactionType;
    price: number;
    date: string;
    categoryName?: string;
}
//# sourceMappingURL=transaction.d.ts.map