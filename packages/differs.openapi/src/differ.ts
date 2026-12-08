/**
 * OpenAPI Differ
 *
 * Compares two OpenAPI specifications and detects breaking changes.
 * Supports OpenAPI 3.0 and 3.1.
 */

import type { ChangeSeverity, DiffResult, RawChange } from '@contractual/types';
import { assembleResult, classify, classifyPropertyAdded } from '@contractual/differs.core';
import { resolveOpenApiSpec } from './resolver.js';
import { diffStructural } from './structural.js';
import { classifyPropertyAddition, supportedDialect } from './property-addition.js';

/**
 * Diff two OpenAPI specification files
 *
 * @param oldSpecPath - Path to the old/base OpenAPI spec file
 * @param newSpecPath - Path to the new/changed OpenAPI spec file
 * @returns DiffResult with classified changes and suggested bump
 */
export async function diffOpenApi(oldSpecPath: string, newSpecPath: string): Promise<DiffResult> {
  const oldSpec = await resolveOpenApiSpec(oldSpecPath);
  const newSpec = await resolveOpenApiSpec(newSpecPath);

  return diffOpenApiObjects(oldSpec, newSpec);
}

/**
 * Diff two resolved OpenAPI spec objects directly
 *
 * @param oldSpec - The old/base OpenAPI spec object (fully resolved)
 * @param newSpec - The new/changed OpenAPI spec object (fully resolved)
 * @returns DiffResult with classified changes and suggested bump
 */
export function diffOpenApiObjects(
  oldSpec: Record<string, unknown>,
  newSpec: Record<string, unknown>
): DiffResult {
  const rawChanges = diffStructural(oldSpec, newSpec);
  const oldUsesNullable = typeof oldSpec.openapi === 'string' && oldSpec.openapi.startsWith('3.0.');
  const newUsesNullable = typeof newSpec.openapi === 'string' && newSpec.openapi.startsWith('3.0.');
  const supportedDocumentDialects = [oldSpec, newSpec].every(
    (spec) => !Object.hasOwn(spec, 'jsonSchemaDialect') || supportedDialect(spec.jsonSchemaDialect)
  );
  const bothOpenApi31 = [oldSpec, newSpec].every(
    (spec) => typeof spec.openapi === 'string' && spec.openapi.startsWith('3.1.')
  );
  return assembleResult(rawChanges, newSpec, {
    classifyFn: (change, schema) =>
      classifyOpenApiChange(
        change,
        schema,
        oldUsesNullable,
        newUsesNullable,
        supportedDocumentDialects,
        bothOpenApi31
      ),
  });
}

function classifyOpenApiChange(
  change: RawChange,
  newSpec: unknown,
  oldUsesNullable: boolean,
  newUsesNullable: boolean,
  supportedDocumentDialects: boolean,
  bothOpenApi31: boolean
): ChangeSeverity {
  if (change.enumConstraintEquivalent) return 'non-breaking';

  // oneOf accepts exactly one matching branch. Either narrowing or widening
  // a branch can invalidate old inputs or introduce outputs old clients reject.
  // Without proving branch disjointness, treat enum changes conservatively.
  if (change.type.startsWith('enum-') && /\/oneOf\/\d+\//.test(change.path)) {
    return 'breaking';
  }

  if (change.schemaDirection === 'output') {
    // Responses must remain valid against the schema known to existing clients.
    // A const replacement is disjoint, rather than a narrowing: the walker
    // represents it as enum-value-removed with both values populated.
    if (
      change.type === 'enum-value-removed' &&
      change.path.endsWith('/const') &&
      change.newValue !== undefined
    ) {
      return 'breaking';
    }

    if (change.type === 'enum-value-added' || change.type === 'enum-removed') {
      return 'breaking';
    }

    if (change.type === 'enum-value-removed' || change.type === 'enum-added') {
      return 'non-breaking';
    }

    if (change.type === 'required-removed') {
      return 'breaking';
    }

    if (change.type === 'required-added') {
      return 'non-breaking';
    }
  }

  if (change.type === 'property-added') {
    if (change.propertyAddition)
      return classifyPropertyAddition(
        change,
        oldUsesNullable,
        newUsesNullable,
        supportedDocumentDialects,
        bothOpenApi31
      );
    return classifyPropertyAdded(change, newSpec);
  }

  return classify(change);
}
