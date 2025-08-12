// import fs from 'fs';
// import path from 'path';
// import { NextResponse } from 'next/server';
// import * as XLSX from 'xlsx';

// export async function GET() {
//   try {
//     const uploadsDir = path.join(process.cwd(), 'uploads');
//     const files = fs.readdirSync(uploadsDir);

//     // Only consider the latest uploaded Excel file
//     const excelFile = files
//       .filter((file) => file.endsWith('.xlsx') || file.endsWith('.xls'))
//       .sort((a, b) => fs.statSync(path.join(uploadsDir, b)).mtime - fs.statSync(path.join(uploadsDir, a)).mtime)[0];

//     if (!excelFile) {
//       return NextResponse.json({ error: 'No Excel file found' }, { status: 404 });
//     }

//     const filePath = path.join(uploadsDir, excelFile);
//     const workbook = XLSX.readFile(filePath);
//     const sheets = workbook.SheetNames.map((name) => {
//       const sheet = workbook.Sheets[name];
//       const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

//       return {
//         sheetName: name,
//         data,
//       };
//     });

//     return NextResponse.json({ sheets });
//   } catch (err) {
//     console.error('Error reading dashboard data:', err);
//     return NextResponse.json({ error: 'Failed to load data' }, { status: 500 });
//   }
// }
