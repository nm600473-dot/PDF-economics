// Google Docs and Drive API integration for exporting Study Guides

export interface DocSection {
  title: string;
  type: 'heading1' | 'heading2' | 'body' | 'bullet' | 'table';
  text: string;
  tableData?: string[][]; // optional grid for tables
}

/**
 * Creates a beautiful study guide Google Doc
 * Uses Google Docs API batchUpdate to insert and format text
 */
export async function createStudyGuideDoc(
  accessToken: string,
  title: string,
  sections: DocSection[]
): Promise<string> {
  // 1. Create a blank Google Doc
  const createResponse = await fetch('https://docs.googleapis.com/v1/documents', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  });

  if (!createResponse.ok) {
    const errData = await createResponse.json();
    throw new Error(errData?.error?.message || 'Failed to create Google Doc');
  }

  const doc = await createResponse.json();
  const documentId = doc.documentId;

  // 2. Prepare the batchUpdate requests
  // To write text safely, we insert text at index 1 in REVERSE order
  // or calculate indices. In Google Docs, inserting at index 1 pushes everything down.
  // By compiling the entire text first and keeping track of character indices, 
  // we can then apply styles. 
  // Alternatively, a simpler and extremely reliable approach is to build the full text,
  // insert it all at index 1, and then send styling requests for the specific ranges!
  
  let fullText = "";
  const ranges: { start: number; end: number; type: string }[] = [];

  // Title at the top
  const titleText = `${title}\n\n`;
  ranges.push({
    start: 1,
    end: 1 + titleText.length,
    type: 'title'
  });
  fullText += titleText;

  // Compile body and track ranges
  for (const sec of sections) {
    const startIdx = fullText.length + 1;
    
    if (sec.type === 'heading1') {
      const heading = `\n${sec.text.toUpperCase()}\n`;
      fullText += heading;
      ranges.push({ start: startIdx, end: startIdx + heading.length, type: 'heading1' });
    } else if (sec.type === 'heading2') {
      const subheading = `\n${sec.text}\n`;
      fullText += subheading;
      ranges.push({ start: startIdx, end: startIdx + subheading.length, type: 'heading2' });
    } else if (sec.type === 'bullet') {
      const bullet = `  • ${sec.text}\n`;
      fullText += bullet;
      ranges.push({ start: startIdx, end: startIdx + bullet.length, type: 'bullet' });
    } else if (sec.type === 'table') {
      // For tables, we can print them as text-grid since Docs API dynamic table insertion 
      // is extremely complex and can fail due to index shifts.
      // A clean monospaced text grid is highly readable in Docs!
      let tableText = "\n";
      if (sec.tableData && sec.tableData.length > 0) {
        // Find max col widths
        const colWidths = sec.tableData[0].map((_, colIdx) => {
          return Math.max(...sec.tableData!.map(row => (row[colIdx] || "").length)) + 2;
        });
        
        sec.tableData.forEach((row, rowIdx) => {
          const rowStr = row.map((val, colIdx) => (val || "").padEnd(colWidths[colIdx])).join(" | ");
          tableText += `| ${rowStr} |\n`;
          if (rowIdx === 0) {
            tableText += `| ${colWidths.map(w => "-".repeat(w)).join("-|-")} |\n`;
          }
        });
      }
      tableText += "\n";
      fullText += tableText;
      ranges.push({ start: startIdx, end: startIdx + tableText.length, type: 'table' });
    } else {
      const body = `${sec.text}\n\n`;
      fullText += body;
      ranges.push({ start: startIdx, end: startIdx + body.length, type: 'body' });
    }
  }

  // Build requests array
  const requests: any[] = [
    {
      insertText: {
        text: fullText,
        location: { index: 1 }
      }
    }
  ];

  // Apply styling to the ranges
  for (const r of ranges) {
    if (r.type === 'title') {
      requests.push({
        updateTextStyle: {
          textStyle: {
            bold: true,
            fontSize: { magnitude: 24, unit: 'PT' },
            foregroundColor: { color: { rgbColor: { red: 0.1, green: 0.1, blue: 0.3 } } },
            weightedFontFamily: { fontFamily: 'Arial' }
          },
          fields: 'bold,fontSize,foregroundColor,weightedFontFamily',
          range: { startIndex: r.start, endIndex: r.end }
        }
      });
    } else if (r.type === 'heading1') {
      requests.push({
        updateTextStyle: {
          textStyle: {
            bold: true,
            fontSize: { magnitude: 16, unit: 'PT' },
            foregroundColor: { color: { rgbColor: { red: 0.1, green: 0.4, blue: 0.2 } } },
            weightedFontFamily: { fontFamily: 'Arial' }
          },
          fields: 'bold,fontSize,foregroundColor,weightedFontFamily',
          range: { startIndex: r.start, endIndex: r.end }
        }
      });
    } else if (r.type === 'heading2') {
      requests.push({
        updateTextStyle: {
          textStyle: {
            bold: true,
            fontSize: { magnitude: 12, unit: 'PT' },
            foregroundColor: { color: { rgbColor: { red: 0.3, green: 0.3, blue: 0.3 } } },
            weightedFontFamily: { fontFamily: 'Arial' }
          },
          fields: 'bold,fontSize,foregroundColor,weightedFontFamily',
          range: { startIndex: r.start, endIndex: r.end }
        }
      });
    } else if (r.type === 'table') {
      requests.push({
        updateTextStyle: {
          textStyle: {
            weightedFontFamily: { fontFamily: 'Courier New' },
            fontSize: { magnitude: 10, unit: 'PT' },
            foregroundColor: { color: { rgbColor: { red: 0.2, green: 0.2, blue: 0.2 } } }
          },
          fields: 'weightedFontFamily,fontSize,foregroundColor',
          range: { startIndex: r.start, endIndex: r.end }
        }
      });
    } else {
      requests.push({
        updateTextStyle: {
          textStyle: {
            fontSize: { magnitude: 11, unit: 'PT' },
            foregroundColor: { color: { rgbColor: { red: 0.1, green: 0.1, blue: 0.1 } } },
            weightedFontFamily: { fontFamily: 'Arial' }
          },
          fields: 'fontSize,foregroundColor,weightedFontFamily',
          range: { startIndex: r.start, endIndex: r.end }
        }
      });
    }
  }

  // 3. Submit batchUpdate to format the document
  const updateResponse = await fetch(`https://docs.googleapis.com/v1/documents/${documentId}:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ requests }),
  });

  if (!updateResponse.ok) {
    const errData = await updateResponse.json();
    throw new Error(errData?.error?.message || 'Failed to format Google Doc');
  }

  return `https://docs.google.com/document/d/${documentId}/edit`;
}
