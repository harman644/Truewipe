import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { BrandEmblem } from './BrandEmblem';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application boundary caught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080808] text-[#F5F2EB] flex items-center justify-center px-6">
          <div className="max-w-md w-full border border-[#C6A15B]/30 bg-[#111111] p-8 text-center">
            <BrandEmblem size={56} className="mx-auto mb-5" />
            <h1 className="font-serif text-2xl text-[#F5F2EB] mb-3">
              Something interrupted your session
            </h1>
            <p className="text-sm text-[#88847D] mb-6 leading-relaxed">
              Please refresh to restore the TRUE WIPE CAR WASH studio experience. If you were submitting a booking, you can also reach us directly at 99214-00015.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="gold-metallic-btn px-6 py-2.5 text-xs font-semibold tracking-widest uppercase transition-transform active:scale-95"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
