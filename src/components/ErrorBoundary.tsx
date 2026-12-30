import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'Error inesperado en la interfaz.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#110D16] text-[#F3EDE0] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#C8A253]/50 bg-[#1B1426] p-6 shadow-2xl space-y-4 text-center">
            <h1 className="font-display text-xl font-bold text-[#F5CE6B]">
              Se produjo un fallo en la partida
            </h1>
            <p className="text-xs text-[#D4C7E0] break-words bg-black/35 rounded-lg p-3 border border-white/10 font-mono">
              {this.state.errorMessage}
            </p>
            <div className="flex justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
              >
                Reintentar
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-lg bg-[#E8BA4C] hover:bg-[#F7D37A] text-xs font-bold text-[#140F1A] cursor-pointer"
              >
                Recargar aplicación
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
