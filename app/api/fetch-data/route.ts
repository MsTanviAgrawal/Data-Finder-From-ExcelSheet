
import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';
import * as XLSX from 'xlsx';

export async function POST(request: Request) {
  try {
    const { username } = await request.json();

    if (!username) {
      return NextResponse.json({ error: "Username is required" }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), 'app', 'data', 'Project-Management-Sample-Data.xlsx');
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "Excel file not found" }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const data: any[] = XLSX.utils.sheet_to_json(sheet, { range: 5, defval: "" });
    
    const userData = data.find(row => 
      Object.values(row).some(val => 
        String(val).toLowerCase().trim() === username.toLowerCase().trim()
      )
    );

    if (!userData) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(userData);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}


// import { NextResponse } from 'next/server';
// import path from 'path';
// import fs from 'fs';
// import * as XLSX from 'xlsx';

// export async function POST(request: Request) {
//   try {
//     const { username } = await request.json();

//     if (!username) {
//       return NextResponse.json({ error: "Username is required" }, { status: 400 });
//     }

//     const filePath = path.join(process.cwd(), 'app', 'data', 'Project-Management-Sample-Data.xlsx');
    
//     if (!fs.existsSync(filePath)) {
//       return NextResponse.json({ error: "Excel file not found in app/data" }, { status: 404 });
//     }

//     // 2. Read the file
//     const fileBuffer = fs.readFileSync(filePath);
//     const workbook = XLSX.read(fileBuffer, { type: 'buffer' });

//     // 3. Get the first sheet
//     const sheetName = workbook.SheetNames[0];
//     const sheet = workbook.Sheets[sheetName];

//     // 4. Convert sheet to JSON
//     const data: any[] = XLSX.utils.sheet_to_json(sheet);

//     const userData = data.find(row => 
//       Object.values(row).some(val => 
//         String(val).toLowerCase() === username.toLowerCase()
//       )
//     );

//     if (!userData) {
//       return NextResponse.json({ error: "User not found" }, { status: 404 });
//     }

//     return NextResponse.json(userData);
//   } catch (error) {
//     return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
//   }
// }

