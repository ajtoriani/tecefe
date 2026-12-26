import { Component, type ReactNode } from 'react';

/** Rede de segurança: se algo inesperado quebrar a renderização, mostra uma mensagem amigável em vez de uma tela branca. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) { console.error('Erro inesperado na interface:', error); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main role="alert" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center', background: '#F7F5F1', color: '#1C2157', fontFamily: 'Inter, sans-serif' }}>
        <div>
          <h1 style={{ fontFamily: 'Manrope, sans-serif', fontSize: '2rem', marginBottom: 12 }}>Algo não saiu como esperado.</h1>
          <p style={{ marginBottom: 24 }}>Desculpe o transtorno. Tente recarregar a página ou voltar ao início.</p>
          <button onClick={() => location.reload()} style={{ minHeight: 48, padding: '0 28px', borderRadius: 999, border: 0, background: '#3D62A8', color: '#fff', fontWeight: 700, cursor: 'pointer', marginRight: 12 }}>Recarregar</button>
          <a href="/" style={{ color: '#3D62A8', fontWeight: 600 }}>Ir para o início</a>
        </div>
      </main>
    );
  }
}
