function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

export async function fetchSchedule() {
  const SHEET_ID = '1P--wtuvsTjwTc4ry_fk7GSQmgqqXL9QSUF0ZHNBtw24';
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      redirect: 'follow',
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const csv = await res.text();
    const lines = csv.trim().split('\n').filter(Boolean);

    return lines.slice(1).map((line, index) => {
      const cols = parseCSVLine(line);
      return {
        id: index,
        date: cols[0] ?? '',
        dayOfWeek: cols[1] ?? '',
        time: cols[2] ?? '',
        content: cols[3] ?? '',
        department: cols[4] ?? '',
        completed: (cols[5] ?? '').toUpperCase() === 'TRUE',
        notes: cols[6] ?? '',
      };
    });
  } catch (err) {
    console.error('스프레드시트 불러오기 실패:', err);
    return [];
  }
}
