import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { sanitizeAccountName } from '@/lib/sanitize';

export async function POST(req) {
  const data = await req.formData();
  const file = data.get('file');
  const account = data.get('account');

  if (!file || !account) {
    return Response.json({ error: 'Missing file or account' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const sanitized = sanitizeAccountName(account);
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', sanitized);
  await mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, file.name);
  await writeFile(filePath, buffer);

  const fileUrl = `/uploads/${sanitized}/${file.name}`;
  return Response.json({ success: true, url: fileUrl });
}
