import { z } from 'zod';

/**
 * Response schemas refuse a body only when it lacks something the return type
 * promises (ADR-0001). Everything else ManyChat may leave out, send as `null`,
 * or extend, so objects are loose and optional values normalise to `null`.
 */
export function nullable<Schema extends z.ZodType>(schema: Schema) {
  return schema.nullish().transform(value => value ?? null);
}

export function list<Schema extends z.ZodType>(item: Schema) {
  return z
    .array(item)
    .nullish()
    .transform(items => items ?? []);
}

/**
 * Subscriber, page and Instagram ids are documented as integers but returned as
 * strings, and some exceed `Number.MAX_SAFE_INTEGER`. Always a string here.
 */
export const ExternalId = z.union([z.string(), z.number()]).transform(String);

/** A custom or bot field value. Dates are `YYYY-MM-DD`, datetimes ISO 8601. */
export const FieldValue = z.union([z.string(), z.number(), z.boolean()]);
export type FieldValue = z.infer<typeof FieldValue>;

export type FieldType = 'text' | 'number' | 'date' | 'datetime' | 'boolean';

/** For endpoints that answer `{ "status": "success" }` and nothing else. */
export const NoData = z
  .unknown()
  .optional()
  .transform((): undefined => undefined);

/** One of ManyChat's per-item error messages, and the field it names, if any. */
export interface ErrorDetail {
  field: string | null;
  message: string;
}

const ListedMessages = z
  .array(z.looseObject({ message: z.string() }))
  .transform(entries => entries.map(({ message }): ErrorDetail => ({ field: null, message })));

/** `createSubscriber` and other validations key their messages by field. */
const KeyedMessages = z
  .record(z.string(), z.looseObject({ message: z.union([z.string(), z.array(z.string())]) }))
  .transform(byField =>
    Object.entries(byField).flatMap(([field, { message }]) =>
      (Array.isArray(message) ? message : [message]).map((text): ErrorDetail => ({
        field,
        message: text,
      })),
    ),
  );

export const ErrorBody = z.looseObject({
  status: z.literal('error'),
  message: z.string().optional(),
  code: z.number().optional(),
  details: z
    .looseObject({
      messages: z.union([ListedMessages, KeyedMessages]).optional().catch(undefined),
    })
    .optional()
    .catch(undefined),
});
