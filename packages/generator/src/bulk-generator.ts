import { CanadianIdentity } from '@maplefill/shared';
import { generateCanadianIdentity, IdentityGeneratorOptions } from './identity-generator';

export interface BulkGenerationOptions extends IdentityGeneratorOptions {
  total: number;
  chunkSize?: number;
  onProgress?: (progress: number, completed: number, total: number) => void;
  shouldCancel?: () => boolean;
}

/**
 * Generates test identities in non-blocking asynchronous chunks to prevent freezing UI.
 */
export async function generateBulkIdentities(
  options: BulkGenerationOptions
): Promise<CanadianIdentity[]> {
  const { total, chunkSize = 200, onProgress, shouldCancel, ...genOptions } = options;
  const results: CanadianIdentity[] = [];

  let completed = 0;

  while (completed < total) {
    if (shouldCancel && shouldCancel()) {
      break;
    }

    const currentBatchSize = Math.min(chunkSize, total - completed);
    for (let i = 0; i < currentBatchSize; i++) {
      results.push(generateCanadianIdentity(genOptions));
    }

    completed += currentBatchSize;
    const progress = Math.min(100, Math.round((completed / total) * 100));

    if (onProgress) {
      onProgress(progress, completed, total);
    }

    // Yield control to event loop so UI stays 100% responsive
    if (completed < total) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  return results;
}

