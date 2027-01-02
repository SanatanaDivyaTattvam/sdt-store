'use client';

import React from 'react';
import { RotateCcw, AlertTriangle } from 'lucide-react';

interface State {
  hasError: boolean;
  message?: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  componentDidCatch(error: Error) {
    console.error('SDT Store ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6EDE0] flex items-center justify-center p-4">
          <div className="max-w-lg w-full sdt-talapatra-card rounded-3xl p-8 text-center space-y-4 border-2 border-[#B8862D]">
            <AlertTriangle className="w-12 h-12 text-[#9E0000] mx-auto" />
            <h1 className="text-2xl font-bold text-[#6E1818] font-display-te">
              క్షమించండి • Something Went Wrong
            </h1>
            <p className="text-sm text-[#3D1409]">
              మా వెబ్‌సైట్‌లో చిన్న సాంకేతిక సమస్య ఏర్పడింది. దయచేసి పేజీని రీలోడ్ చేయండి.
              <br />
              A small technical issue occurred. Please reload the store safely.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[46px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>రీలోడ్ చేయండి • Reload Store</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
