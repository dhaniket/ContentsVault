import type { Fields } from "../../src/domain.ts";
export const samples: Record<string, Fields> = {
  desk: {
    merchant: "Northline Electronics",
    number: "NL-1042",
    date: "2026-09-18",
    currency: "INR",
    items: [
      {
        name: "27-inch QHD display",
        quantity: 1,
        amount: "18500.00",
        serial: "",
        page: 1,
        evidence: "27-inch QHD display    1    18500.00",
      },
      {
        name: "Wireless keyboard",
        quantity: 1,
        amount: "2850.00",
        serial: "",
        page: 1,
        evidence: "Wireless keyboard    1    2850.00",
      },
      {
        name: "USB-C travel dock",
        quantity: 1,
        amount: "4250.00",
        serial: "",
        page: 1,
        evidence: "USB-C travel dock    1    4250.00",
      },
    ],
  },
  camera: {
    merchant: "Fieldwork Camera Co.",
    number: "FW-2081",
    date: "2026-10-06",
    currency: "INR",
    items: [
      {
        name: "Mirrorless camera body",
        quantity: 1,
        amount: "52000.00",
        serial: "",
        page: 1,
        evidence: "Mirrorless camera body    1    52000.00",
      },
      {
        name: "35mm prime lens",
        quantity: 1,
        amount: "14500.00",
        serial: "",
        page: 1,
        evidence: "35mm prime lens    1    14500.00",
      },
    ],
  },
  audio: {
    merchant: "Studio Supply",
    number: "ST-3170",
    date: "2026-11-11",
    currency: "INR",
    items: [
      {
        name: "Wireless over-ear headphones",
        quantity: 1,
        amount: "7900.00",
        serial: "",
        page: 1,
        evidence: "Wireless over-ear headphones    1    7900.00",
      },
      {
        name: "Desktop microphone",
        quantity: 1,
        amount: "4250.00",
        serial: "",
        page: 1,
        evidence: "Desktop microphone    1    4250.00",
      },
    ],
  },
};
