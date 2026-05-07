export function requiredString(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function optionalString(formData: FormData, name: string) {
  const value = requiredString(formData, name);
  return value.length > 0 ? value : null;
}

export function commaSeparated(formData: FormData, name: string) {
  return requiredString(formData, name)
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

export function checkboxValues<T extends string>(formData: FormData, name: string) {
  return formData
    .getAll(name)
    .filter((value): value is T => typeof value === "string" && value.length > 0);
}

export function optionalInt(formData: FormData, name: string) {
  const value = requiredString(formData, name);
  return value.length > 0 ? Number(value) : null;
}

export function jsonObjectFromTextarea(formData: FormData, name: string) {
  const value = requiredString(formData, name);

  if (!value) {
    return null;
  }

  const parsed = JSON.parse(value) as unknown;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`${name} must be a JSON object`);
  }

  return parsed as Record<string, unknown>;
}
