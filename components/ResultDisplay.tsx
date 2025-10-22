'use client'

import React, { useState } from 'react'

interface ResultDisplayProps {
  analysis: string
}

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
    }

    return (
        <button onClick={handleCopy} className="absolute top-2 right-2 bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs font-semibold py-1 px-2 rounded-md transition-colors">
            {copied ? 'Disalin!' : 'Salin'}
        </button>
    )
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ analysis }) => {
  const renderMarkdown = () => {
    // FIX: Changed JSX.Element[] to React.ReactNode[] to resolve 'Cannot find namespace JSX' error.
    const elements: React.ReactNode[] = []
    const lines = analysis.split('\n')
    let inCodeBlock = false
    let codeBlockContent: string[] = []
    let listItems: string[] = []

    const flushList = (key: string) => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={key} className="list-disc list-inside space-y-1 my-4 pl-4">
            {listItems.map((item, i) => {
                const formattedItem = item.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-100">$1</strong>').replace(/`(.*?)`/g, '<code class="bg-slate-700 text-cyan-400 rounded px-1.5 py-0.5 text-sm font-mono">$1</code>')
                return <li key={i} dangerouslySetInnerHTML={{ __html: formattedItem }} />
            })}
          </ul>
        )
        listItems = []
      }
    }

    lines.forEach((line, index) => {
      if (line.startsWith('```')) {
        flushList(`ul-${index}`)
        if (inCodeBlock) {
          const codeString = codeBlockContent.join('\n')
          elements.push(
            <div key={`pre-wrapper-${index}`} className="relative my-4">
              <pre className="bg-slate-950/70 border border-slate-700 rounded-lg p-4 pt-8 overflow-x-auto text-sm text-slate-300">
                <code>{codeString}</code>
              </pre>
              <CopyButton text={codeString} />
            </div>
          )
          codeBlockContent = []
        }
        inCodeBlock = !inCodeBlock
      } else if (inCodeBlock) {
        codeBlockContent.push(line)
      } else if (line.startsWith('### ')) {
        flushList(`ul-${index}`)
        elements.push(<h3 key={index} className="text-xl font-semibold mt-6 mb-2 text-cyan-400">{line.substring(4)}</h3>)
      } else if (line.startsWith('## ')) {
        flushList(`ul-${index}`)
        elements.push(<h2 key={index} className="text-2xl font-bold mt-8 mb-3 border-b border-slate-700 pb-2 text-white">{line.substring(3)}</h2>)
      } else if (line.startsWith('# ')) {
        flushList(`ul-${index}`)
        elements.push(<h1 key={index} className="text-3xl font-extrabold mt-10 mb-4 border-b border-slate-600 pb-3 text-white">{line.substring(2)}</h1>)
      } else if (line.trim().startsWith('* ')) {
        listItems.push(line.trim().substring(2))
      } else if (line.trim()) {
        flushList(`ul-${index}`)
        const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-100">$1</strong>').replace(/`(.*?)`/g, '<code class="bg-slate-700 text-cyan-400 rounded px-1.5 py-0.5 text-sm font-mono">$1</code>')
        elements.push(<p key={index} className="my-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedLine }} />)
      }
    })

    flushList(`ul-final`)
    if(inCodeBlock && codeBlockContent.length > 0){
        const codeString = codeBlockContent.join('\n')
        elements.push(
          <div key={`pre-wrapper-final`} className="relative my-4">
            <pre className="bg-slate-950/70 border border-slate-700 rounded-lg p-4 pt-8 overflow-x-auto text-sm text-slate-300">
                <code>{codeString}</code>
            </pre>
            <CopyButton text={codeString} />
          </div>
        )
    }

    return elements
  }

  return <div className="text-slate-300">{renderMarkdown()}</div>
}

