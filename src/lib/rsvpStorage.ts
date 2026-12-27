export interface RsvpPayload {
  guest_name: string;
  mobile_number: string;
  guest_count: number;
  attending_wedding: boolean;
  attending_reception: boolean;
  personal_message: string;
}

export interface RsvpRecord extends RsvpPayload {
  id: string;
  created_at: string;
}

const STORAGE_KEY = 'animesh_moupriya_rsvps_v1';

export function loadRsvps(): RsvpRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RsvpRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveRsvp(payload: RsvpPayload): { ok: boolean; record?: RsvpRecord; error?: string } {
  try {
    const existing = loadRsvps();
    const record: RsvpRecord = {
      id:
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      guest_name: payload.guest_name.trim(),
      mobile_number: payload.mobile_number.trim(),
      guest_count: payload.guest_count,
      attending_wedding: payload.attending_wedding,
      attending_reception: payload.attending_reception,
      personal_message: payload.personal_message.trim(),
      created_at: new Date().toISOString(),
    };
    const updated = [record, ...existing];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return { ok: true, record };
  } catch {
    return {
      ok: false,
      error: 'Unable to save your RSVP in this browser.',
    };
  }
}

export function deleteRsvp(id: string): RsvpRecord[] {
  try {
    const updated = loadRsvps().filter((item) => item.id !== id);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return loadRsvps();
  }
}

export function exportRsvpsToCsv(records: RsvpRecord[]): void {
  const headers = [
    'Guest Name',
    'Mobile Number',
    'Guests',
    'Attending Wedding',
    'Attending Reception',
    'Personal Message',
    'Submitted At',
  ];

  const escapeCsv = (value: string | number | boolean): string => {
    const str = String(value ?? '');
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = records.map((r) => [
    escapeCsv(r.guest_name),
    escapeCsv(r.mobile_number),
    escapeCsv(r.guest_count),
    escapeCsv(r.attending_wedding ? 'Yes' : 'No'),
    escapeCsv(r.attending_reception ? 'Yes' : 'No'),
    escapeCsv(r.personal_message || ''),
    escapeCsv(new Date(r.created_at).toLocaleString()),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'animesh-moupriya-rsvps.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
