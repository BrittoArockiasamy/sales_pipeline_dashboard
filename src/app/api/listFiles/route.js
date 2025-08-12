import { readdir } from 'fs/promises';
import path from 'path';
import { sanitizeAccountName } from '@/lib/sanitize';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const account = searchParams.get('account');
  if (!account) {
    return Response.json({ success: false, error: 'Missing account' }, { status: 400 });
  }

  const sanitized = sanitizeAccountName(account);
  const dirPath = path.join(process.cwd(), 'public', 'uploads', sanitized);

  try {
    const files = await readdir(dirPath);
    const fileUrls = files.map((file) => `/uploads/${sanitized}/${file}`);
    return Response.json({ success: true, files: fileUrls });
  } catch (err) {
    return Response.json({ success: true, files: [] }); // No files = empty list
  }
}
