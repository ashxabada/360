// Google Sheets integration via Google Apps Script Web App
// To set up: Create a Google Apps Script that accepts POST requests and writes to a Sheet
// Deploy as Web App and paste the URL below

const SHEETS_WEBHOOK_URL = '';  // Paste your Google Apps Script Web App URL here

export interface LeadData {
  name: string;
  phone: string;
  email: string;
  message: string;
  source: 'chatbot' | 'contact';
  timestamp: string;
}

export async function submitToSheets(data: LeadData): Promise<boolean> {
  // Store locally first
  const leads = JSON.parse(localStorage.getItem('mardieli_leads') || '[]');
  leads.push({ ...data, id: `lead-${Date.now()}` });
  localStorage.setItem('mardieli_leads', JSON.stringify(leads));

  // If webhook URL is configured, also send to Google Sheets
  if (SHEETS_WEBHOOK_URL) {
    try {
      await fetch(SHEETS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        mode: 'no-cors',
      });
    } catch (e) {
      console.error('Failed to submit to Google Sheets:', e);
    }
  }

  return true;
}

export function getLeads(): (LeadData & { id: string })[] {
  return JSON.parse(localStorage.getItem('mardieli_leads') || '[]');
}
