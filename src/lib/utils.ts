export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[];

function flatten(input: ClassValue): string[] {
  if (!input || typeof input === "boolean") return [];
  if (typeof input === "string" || typeof input === "number") {
    return [String(input)];
  }
  if (Array.isArray(input)) {
    return input.flatMap(flatten);
  }
  return [];
}

export function cn(...inputs: ClassValue[]): string {
  return inputs.flatMap(flatten).join(" ").trim();
}
