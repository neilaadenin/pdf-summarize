// PDF text extraction using backend API
export interface PDFTextResult {
  text: string
  pageCount: number
  fileName: string
  info?: any
}

export const extractTextFromPDF = async (file: File): Promise<PDFTextResult> => {
  try {
    console.log('Frontend: Processing PDF file:', file.name, 'size:', file.size)
    
    // Send file directly to App Router API
    const response = await fetch('/api/parse-pdf', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/pdf',
      },
      body: file
    })
    
    console.log('Frontend: API Response status:', response.status)
    
    if (!response.ok) {
      throw new Error(`API Error ${response.status}: ${response.statusText}`)
    }
    
    const result = await response.json()
    console.log('Frontend: PDF parsed successfully!')
    console.log('Frontend: Text length:', result.text.length)
    console.log('Frontend: Page count:', result.pageCount)
    
    // ALWAYS return result from API
    return {
      text: result.text,
      pageCount: result.pageCount,
      fileName: result.fileName,
      info: result.info
    }
    
  } catch (error) {
    console.error('Frontend: PDF processing error:', error)
    // Even on error, return a result - never reject
    return {
      text: `[PDF Processing Error]\n\nFile: ${file.name}\nError: ${error instanceof Error ? error.message : 'Unknown error'}\n\nSolusi:\n1. Pastikan file adalah PDF yang valid\n2. Coba file PDF lain\n3. Gunakan copy-paste manual:\n   - Buka PDF di browser/Adobe Reader\n   - Select All (Ctrl+A)\n   - Copy (Ctrl+C)\n   - Paste di textarea\n\nKemudian klik "Analisis dengan AI"`,
      pageCount: 1,
      fileName: file.name,
      info: { error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }
}

export const isPDFFile = (file: File): boolean => {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}