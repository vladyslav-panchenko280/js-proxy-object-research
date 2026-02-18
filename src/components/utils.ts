type ClassValue = string | number | bigint | boolean | ClassArray | ClassDictionary | null | undefined;
type ClassDictionary = Record<string, unknown>;
type ClassArray = ClassValue[];

function clsx(...inputs: ClassArray): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;

    if (typeof input === 'string') {
      classes.push(input);
    } else if (Array.isArray(input)) {
      const inner = clsx(...input);
      if (inner) classes.push(inner);
    } else if (typeof input === 'object') {
      for (const [key, value] of Object.entries(input)) {
        if (value) classes.push(key);
      }
    }
  }

  return classes.join(' ');
}

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
