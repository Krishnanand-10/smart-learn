'use client';

import { useState } from 'react';
import GenerationForm from '@/components/GenerationForm';
import SummaryViewer from '@/components/SummaryViewer';

export default function InputHubPage() {
  const [summaryData, setSummaryData] = useState(null);

  return (
    <>
      {!summaryData ? (
        <GenerationForm 
          title="Summarize Content"
          subtitle="Extract high-yield executive summaries from long-winded documents, research papers, or exhausting video lectures."
          resourceName="Summary"
          apiEndpoint="/api/summarize"
          onGenerated={setSummaryData}
        />
      ) : (
        <div className="main-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '5vh' }}>
          <SummaryViewer data={summaryData} />
          
          <button 
            onClick={() => setSummaryData(null)}
            style={{
              marginTop: '3rem',
              background: 'transparent',
              color: 'var(--text-subtle)',
              border: '1px solid var(--border-color)',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'all 0.2s'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--text-highlight)';
              e.currentTarget.style.borderColor = 'var(--accent-color)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--text-subtle)';
              e.currentTarget.style.borderColor = 'var(--border-color)';
            }}
          >
            Summarize Another Topic
          </button>
        </div>
      )}
    </>
  );
}
