export type ClassValue =
  | string
  | number
  | false
  | null
  | undefined
  | ClassValue[];

/**
 * Join class names, dropping falsy values. Intentionally dependency-free:
 * conflicts are avoided by keeping variant maps in the primitives themselves
 * and only passing non-conflicting structural classes via `className`.
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  const walk = (value: ClassValue) => {
    if (!value) return;
    if (Array.isArray(value)) value.forEach(walk);
    else out.push(String(value));
  };
  inputs.forEach(walk);
  return out.join(" ");
}
