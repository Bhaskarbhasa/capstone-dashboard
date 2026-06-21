import { google } from 'googleapis';
import { NextResponse } from 'next/server';
import credentials from '../../../credentials.json';

export async function GET() {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: credentials.client_email,
        private_key: credentials.private_key,
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    
    // Replace with your actual Sheet ID and the exact name of the tab (e.g., 'Form Responses 1')
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: '1WARktm4dM5cffxjgIbx9fp4hsPfUFH45xB9tu6qlB18',
      range: 'Form Responses 1!A2:D100', 
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) return NextResponse.json({ data: [] });

    // Map the rows into a clean JSON format
    // Assuming columns: A=Timestamp, B=Name, C=Project Choice, D=Reason
    const formattedData = rows.map((row) => ({
      timestamp: row[0] || '',
      name: row[1] || 'Anonymous',
      project: row[2] || 'Undecided',
      reason: row[3] || 'No reason provided',
    }));

    return NextResponse.json({ data: formattedData });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}