import { Budget, BudgetSummary } from "../../types/budget";
export declare function createBudget(input: {
    userId: string;
    amount: number;
}): Promise<Budget>;
export declare function getCurrentMonthBudgetSummary(userId: string): Promise<BudgetSummary>;
//# sourceMappingURL=budget.service.d.ts.map