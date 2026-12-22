export function capitalizeFirst(name?: string | null): string {
  const trimmed = name?.trim() ?? "";
  if (!trimmed) return "";

  return trimmed[0].toUpperCase() + trimmed.slice(1);
}