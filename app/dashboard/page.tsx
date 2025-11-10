'use client';

import React, { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabaseClient';
import { AnalysisResult } from '@/types/index';
import DashboardView from '@/components/DashboardView';


export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        setError(null);
      } else {
        setError('Please upload a PDF file');
        setFile(null);
      }
    }
  };

  const analyzeStatement = async () => {
    if (!file) return;

    setAnalyzing(true);
    setError(null);

    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        throw new Error('User not authenticated');
      }

      // Upload file
      const formData = new FormData();
      formData.append('file', file);
      formData.append('userId', user.id);

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadRes.ok) {
        throw new Error('Failed to upload file');
      }

      const { filePath } = await uploadRes.json();

      // Analyze file
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath, userId: user.id }),
      });

      if (!analyzeRes.ok) {
        throw new Error('Failed to analyze statement');
      }

      const { analysis: result } = await analyzeRes.json();
      setAnalysis(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#e8e8e8] to-[#dcc2ff] p-4 md:p-8">
      {!analysis ? (
        <div className="max-w-3xl mx-auto mt-20">
          <h1 className="text-9xl text-black font-regular text-center mb-8 tracking-tighter">
            See exactly where your money goes
          </h1>
          <p className='text-black text-center mb-12'>By uploading your bank statement and getting instant AI-powered insights, charts, reports, and smarter recommendations in seconds.</p>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <label htmlFor="file-upload" className="block">
              <div className="border-2 border-dashed rounded-xl p-12 text-center cursor-pointer hover:border-blue-400">
                <Upload className="w-16 h-16 mx-auto mb-4 text-black stroke-1" />
                <h4 className="text-2xl text-slate-700 mb-2">
                  {file ? file.name : 'Upload Bank Statement (PDF)'}
                </h4>
              </div>
              <input
                id="file-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {error && (
              <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            <button
              onClick={analyzeStatement}
              disabled={!file || analyzing}
              className="w-full mt-6 py-4 bg-black text-white rounded-xl font-semibold hover:bg-black disabled:bg-black/40 disabled:cursor-not-allowed"
            >
              {analyzing ? (
                <span className="flex items-center justify-center gap-2 dm-sans text-lg">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </span>
              ) : (
                'Analyze Statement'
              )}
            </button>
          </div>
        </div>
      ) : (
        <DashboardView analysis={analysis} onReset={() => setAnalysis(null)} />
      )}
    </div>
  );
}