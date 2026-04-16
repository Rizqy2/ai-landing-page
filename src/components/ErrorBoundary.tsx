'use client'
import { Component, ReactNode, ErrorInfo } from 'react'
import { Button } from '@/components/ui/button'

interface Props { children: ReactNode; fallback?: ReactNode }
interface State { hasError: boolean; error?: Error }

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="min-h-[400px] flex flex-col items-center justify-center gap-4 p-8 text-center">
          <div className="text-4xl">⚠️</div>
          <h2 className="text-xl font-semibold">Terjadi kesalahan</h2>
          <p className="text-muted-foreground text-sm max-w-md">
            {this.state.error?.message || 'Sesuatu berjalan tidak sesuai harapan.'}
          </p>
          <Button onClick={() => this.setState({ hasError: false })}>
            Coba lagi
          </Button>
        </div>
      )
    }
    return this.props.children
  }
}
