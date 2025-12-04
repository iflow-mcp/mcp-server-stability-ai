import * as fs from 'fs';
import * as path from 'path';

export interface MetadataResponse {
  responseType: string;
  timeGenerated: string;
}

export function saveMetadata(
  imagePath: string,
  requestParams: any,
  responseInfo?: MetadataResponse,
  error?: Error | string
): void {
  if (process.env.SAVE_METADATA !== 'true' && !error) {
    return;
  }

  if (error && process.env.SAVE_METADATA_FAILED !== 'true') {
    return;
  }

  try {
    const metadataPath = imagePath.replace(/\.(png|jpg|jpeg)$/i, '.txt');
    
    const metadata = {
      timestamp: new Date().toISOString(),
      requestParams,
      ...(responseInfo && { response: responseInfo }),
      ...(error && { error: error.toString() })
    };

    const metadataContent = JSON.stringify(metadata, null, 2);
    fs.writeFileSync(metadataPath, metadataContent, 'utf8');
  } catch (metadataError) {
    console.warn('Failed to save metadata:', metadataError);
  }
}