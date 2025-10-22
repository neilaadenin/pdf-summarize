// app/api/parse-pdf/route.js - App Router implementation
export async function POST(req) {
  try {
    console.log('API: PDF parsing request received (App Router)');
    
    // Get file data as ArrayBuffer
    const arrayBuffer = await req.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    console.log('API: Received file, buffer size:', buffer.length);
    
    if (buffer.length === 0) {
      throw new Error('No data received');
    }
    
    // Dynamic import pdf-parse
    console.log('API: Importing pdf-parse...');
    const pdfParse = (await import("pdf-parse")).default;
    console.log('API: pdf-parse imported successfully');
    
    // Parse PDF
    console.log('API: Starting PDF parsing...');
    const data = await pdfParse(buffer);
    
    console.log('API: PDF parsed successfully!');
    console.log('API: Text length:', data.text ? data.text.length : 0);
    console.log('API: Page count:', data.numpages);
    
    // Ensure we have text content
    if (!data.text || data.text.trim().length === 0) {
      console.log('API: No text extracted from PDF');
      return Response.json({ 
        text: `[PDF File: uploaded.pdf]\n\nPDF berhasil diproses tetapi tidak ada teks yang dapat diekstrak.\n\nKemungkinan penyebab:\n• PDF berisi gambar/scan tanpa teks\n• PDF terproteksi atau terenkripsi\n• Format PDF tidak mendukung ekstraksi teks\n\nSilakan coba:\n1. Buka PDF di browser/Adobe Reader\n2. Copy-paste teks manual\n3. Gunakan OCR tool online untuk scan`,
        pageCount: data.numpages || 1,
        fileName: 'uploaded.pdf',
        info: data.info || {}
      });
    }
    
    return Response.json({ 
      text: data.text,
      pageCount: data.numpages,
      fileName: 'uploaded.pdf',
      info: data.info
    });
    
  } catch (err) {
    console.error("API: PDF Parse Error:", err);
    console.error("API: Error stack:", err.stack);
    
    return Response.json({ 
      text: `[PDF Processing Error]\n\nError: ${err.message}\n\nSolusi:\n1. Pastikan file adalah PDF yang valid\n2. Coba file PDF lain\n3. Gunakan copy-paste manual:\n   - Buka PDF di browser/Adobe Reader\n   - Select All (Ctrl+A)\n   - Copy (Ctrl+C)\n   - Paste di textarea\n\nKemudian klik "Analisis dengan AI"`,
      pageCount: 1,
      fileName: 'error.pdf',
      info: { error: err.message }
    });
  }
}
