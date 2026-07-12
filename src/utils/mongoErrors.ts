export interface DuplicateKeyError {
  code: number;
  keyPattern?: Record<string, unknown>;
}

export const isDuplicateKeyError = (
  error: unknown
): error is DuplicateKeyError => {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as DuplicateKeyError).code === 11000
  );
};