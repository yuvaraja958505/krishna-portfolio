import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    try {
      localStorage.removeItem('admin_user');
      localStorage.removeItem('admin_token');
    } catch {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F0F1F2] p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#D8DCDF] shadow-xl text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F0F1F2] text-[#292D39] border border-[#D8DCDF] flex items-center justify-center mx-auto text-xl font-bold">
              !
            </div>
            <h2 className="text-xl font-bold text-[#000000]">Something went wrong</h2>
            <p className="text-xs text-[#55585C] leading-relaxed">
              {this.state.error?.message || 'An unexpected error occurred while loading the application.'}
            </p>
            <button
              onClick={this.handleReload}
              className="px-6 py-2.5 rounded-full bg-[#000000] hover:bg-[#292D39] text-white font-bold text-xs shadow-md transition-all"
            >
              Clear Cache & Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
