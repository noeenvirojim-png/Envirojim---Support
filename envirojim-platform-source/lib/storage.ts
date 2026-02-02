import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

/**
 * Storage Service Abstraction
 * Production-ready interface. Currently implements Local Disk storage.
 * Switch this implementation to S3/GCS when deploying to cloud.
 */

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

// Ensure dir exists
async function ensureDir() {
    try {
        await fs.access(UPLOAD_DIR);
    } catch {
        await fs.mkdir(UPLOAD_DIR, { recursive: true });
    }
}

export async function uploadFile(file: File): Promise<string> {
    await ensureDir();

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Security: Randomize filename to prevent path traversal / overwrites
    const ext = path.extname(file.name);
    const uniqueName = `${randomUUID()}${ext}`;
    const filePath = path.join(UPLOAD_DIR, uniqueName);

    await fs.writeFile(filePath, buffer);

    // Return public URL
    return `/uploads/${uniqueName}`;
}

export async function deleteFile(fileUrl: string): Promise<void> {
    const fileName = path.basename(fileUrl);
    const filePath = path.join(UPLOAD_DIR, fileName);
    try {
        await fs.unlink(filePath);
    } catch (e) {
        console.error('Failed to delete file', e);
    }
}
