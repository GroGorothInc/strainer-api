import { BadRequestException } from "@nestjs/common";

export function parsePaginationQuery(rawPage?: string, rawSize?: string) {
  const page =
    parseOptionalPositiveInteger(
      rawPage,
      "Invalid page number. Page must be a positive integer.",
    ) ?? 1;
  const size = parseOptionalPositiveInteger(
    rawSize,
    "Invalid size number. Size must be a positive integer.",
  );

  return { page, size };
}

function parseOptionalPositiveInteger(
  value: string | undefined,
  errorMessage: string,
): number | undefined {
  if (value === undefined) return undefined;

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new BadRequestException(errorMessage);
  }
  return parsed;
}
