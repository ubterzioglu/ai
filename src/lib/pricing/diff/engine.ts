import { createHash } from "crypto";
import type { Plan } from "../types";

type ComparableField =
  | "monthly_price"
  | "yearly_price"
  | "seat_price_monthly"
  | "input_price_per_1m_tokens"
  | "output_price_per_1m_tokens"
  | "cached_input_price_per_1m_tokens"
  | "batch_input_price_per_1m_tokens"
  | "batch_output_price_per_1m_tokens"
  | "included_credits"
  | "overage_price";

const COMPARABLE_FIELDS: ComparableField[] = [
  "monthly_price",
  "yearly_price",
  "seat_price_monthly",
  "input_price_per_1m_tokens",
  "output_price_per_1m_tokens",
  "cached_input_price_per_1m_tokens",
  "batch_input_price_per_1m_tokens",
  "batch_output_price_per_1m_tokens",
  "included_credits",
  "overage_price",
];

export type FieldDiff = {
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
  changeType: "increase" | "decrease" | "new" | "removed";
};

export function computeHash(data: Record<string, unknown>): string {
  return createHash("sha256").update(JSON.stringify(data)).digest("hex");
}

export function diffPlans(
  oldPlan: Plan | null,
  newParsed: Record<string, unknown>
): FieldDiff[] {
  const changes: FieldDiff[] = [];

  for (const field of COMPARABLE_FIELDS) {
    const oldValue = oldPlan ? (oldPlan[field] as number | null) : null;
    const newValue = newParsed[field] != null ? Number(newParsed[field]) : null;

    const oldStr = oldValue != null ? String(oldValue) : null;
    const newStr = newValue != null ? String(newValue) : null;

    if (oldStr === newStr) continue;

    let changeType: FieldDiff["changeType"];
    if (oldStr == null && newStr != null) {
      changeType = "new";
    } else if (oldStr != null && newStr == null) {
      changeType = "removed";
    } else if (newValue != null && oldValue != null && newValue > oldValue) {
      changeType = "increase";
    } else {
      changeType = "decrease";
    }

    changes.push({
      fieldName: field,
      oldValue: oldStr,
      newValue: newStr,
      changeType,
    });
  }

  return changes;
}
