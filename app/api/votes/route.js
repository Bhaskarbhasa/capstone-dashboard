import { google } from 'googleapis';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. Pull the secret keys from Vercel's Environment Variables
    const credentialsEnv = process.env.GOOGLE_CREDENTIALS;
    
    if (!credentialsEnv) {
      console.error("GOOGLE_CREDENTIALS environment variable is missing.");
      return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
    }

    // 2. Parse the JSON string back into an object
    const creds = JSON.parse(credentialsEnv);

    // 3. Authenticate with Google
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: creds.client_email,
        // We use .replace() here because environment variables sometimes mess up the formatting of private keys
        private_key: creds.private_key.replace(/\\n/g, '\n'), 
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });
    
    const sheets = google.sheets({ version: 'v4', auth });
    
    // 4. Fetch the data (Make sure your actual Spreadsheet ID is here!)
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: '1WARktm4dM5cffxjgIbx9fp4hsPfUFH45xB9tu6qlB18', 
      range: 'Form Responses 1!A2:D100', 
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) return NextResponse.json({ data: [] });

    // 5. Format the data
    const formattedData = rows.map((row) => ({
      timestamp: row[0] || '',
      name: row[1] || 'Anonymous',
      project: row[2] || 'Undecided',
      reason: row[3] || 'No reason provided',
    }));

    return NextResponse.json({ data: formattedData });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}