import type { Receipt } from "../../receipts/models/receipt";

export const CATEGORY_LABEL_VALUE = [
  {
    label: "Alimentação",
    value: "food",
  },
  {
    label: "Hospedagem",
    value: "hosting",
  },
  {
    label: "Transporte",
    value: "transport",
  },
  {
    label: "Serviços",
    value: "services",
  },
  {
    label: "Outros",
    value: "other",
  },
];

export const CATEGORY = {
  food: "Alimentação",
  hosting: "Hospedagem",
  transport: "Transporte",
  services: "Serviços",
  other: "Outros",
} as const;

export type CATEGORY_VALUES = keyof typeof CATEGORY;

export interface Refund {
  id: string; // UUID
  title: string;
  category: CATEGORY_VALUES;
  value: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  receipt: Receipt;
}
