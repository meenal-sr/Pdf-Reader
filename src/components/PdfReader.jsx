import { PDFViewer } from '@embedpdf/react-pdf-viewer'
import React from 'react';

export default function Reader({ themePreference = 'light' }) {
    const firstUrl = 'https://snippet.embedpdf.com/ebook.pdf';
    const secondUrl = 'https://arxiv.org/pdf/quant-ph/0410100.pdf';
    const src = 'https://snippet.embedpdf.com/ebook.pdf';
  return (
    <>
    <div className="h-[600px] w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-300 shadow-lg dark:border-gray-600">
      <PDFViewer
        config={{
          src: firstUrl,
          theme: { preference: themePreference },
          disabledCategories: ['document-open', 'document-close']
        }}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
    </> 
  )
}
