import { unlink } from 'fs/promises';
import path from 'path';

export async function POST(req) {
  const { account, fileName } = await req.json();

  if (!account || !fileName) {
    return Response.json({ success: false, error: 'Missing data' }, { status: 400 });
  }

  const sanitized = account.replace(/[^\w\-]/g, '_');
  const filePath = path.join(process.cwd(), 'public', 'uploads', sanitized, fileName);

  try {
    await unlink(filePath);
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
