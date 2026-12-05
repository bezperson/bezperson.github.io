// Small helpers for the Google Sheets and Google Forms the site talks to. Nothing here runs on the server.

// A published sheet as rows of cells; quotes, doubled quotes and line breaks inside quotes are handled.
export function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let field = "";
  let row: string[] = [];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (c !== "\r") field += c;
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

// Google Forms never answer the browser (CORS), so the request goes out in no-cors mode: it arrives, but its
// result cannot be read. Success is shown optimistically; only a network failure throws.
export async function submitGoogleForm(action: string, data: FormData) {
  await fetch(action, { method: "POST", mode: "no-cors", body: data });
}
