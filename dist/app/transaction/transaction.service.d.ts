import { Transaction, TransactionType } from "../../types/transaction";
export declare function createTransaction(input: {
    userId: string;
    name: string;
    categoryId: string;
    type: TransactionType;
    price: number;
}): Promise<Transaction>;
export declare function getTransactions(userId: string): Promise<Transaction[]>;
//# sourceMappingURL=transaction.service.d.ts.map