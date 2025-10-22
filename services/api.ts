// Simulated AI analysis service
export interface AnalysisRequest {
  text: string
  file_name?: string
}

export interface AnalysisResponse {
  analysis: string
  success: boolean
  error?: string
}

export const analyzeText = async (text: string, fileName?: string): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Simulate AI analysis
  const analysis = `
# Analisis AI untuk ${fileName || 'Dokumen'}

## Ringkasan
Dokumen ini berisi ${text.length} karakter teks yang telah dianalisis menggunakan teknologi AI.

## Poin Utama
- **Panjang Dokumen**: ${text.length} karakter
- **Jumlah Kata**: ${text.split(' ').length} kata
- **Jumlah Baris**: ${text.split('\n').length} baris

## Analisis Konten
${text.length > 100 ? text.substring(0, 100) + '...' : text}

## Rekomendasi
Dokumen ini dapat dioptimalkan dengan:
1. Strukturisasi yang lebih baik
2. Penambahan metadata
3. Formatting yang konsisten

---
*Analisis ini dibuat oleh AI untuk demonstrasi purposes.*
  `.trim()

  return analysis
}

export const healthCheck = async (): Promise<boolean> => {
  return true
}

