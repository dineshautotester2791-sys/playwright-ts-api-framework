import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

export function validateSchema(schema: object, data: unknown): void {
  const validate = ajv.compile(schema);
  const isValid = validate(data);
  if (!isValid) {
    throw new Error(`JSON Schema validation failed: ${JSON.stringify(validate.errors, null, 2)}`);
  }
}