'use client'

import React from 'react'c

interface CodeInputProps {
  code: string
  onCodeChange: (code: string, fileName?: string) => void
  fileName: string | null
}

export const CodeInput: React.FC<CodeInputProps> = ({ code, onCodeChange, fileName }) => {

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Input Teks</h2>
        <div className="text-sm text-slate-400">
          Copy-paste dari PDF atau teks
        </div>
      </div>

      {fileName && (
        <div className="mb-2 text-sm text-slate-400 bg-slate-700/50 px-3 py-1.5 rounded-md">
          File: <span className="font-medium text-cyan-400">{fileName}</span>
        </div>
      )}

      <div className="mb-4 p-4 bg-slate-800/50 rounded-lg border border-slate-600">
        <h3 className="text-sm font-semibold text-cyan-400 mb-2">Cara Menggunakan:</h3>
        <ul className="text-sm text-slate-300 space-y-1">
          <li>• <strong>PDF:</strong> Buka PDF di browser/reader → Select All (Ctrl+A) → Copy (Ctrl+C) → Paste di bawah</li>
          <li>• <strong>Text:</strong> Copy teks dari dokumen → Paste di bawah</li>
          <li>• <strong>Manual:</strong> Ketik langsung di textarea</li>
        </ul>
      </div>

      <textarea
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        placeholder="Paste teks dari PDF atau dokumen di sini... (Ctrl+V untuk paste)"
        className="flex-grow w-full bg-slate-900/70 border border-slate-700 rounded-lg p-4 text-slate-300 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow min-h-[400px]"
        spellCheck="false"
      />
    </div>
  )
}