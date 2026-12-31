import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Container from '@/layouts/Container'

interface RouteErrorBoundaryProps {
  children: ReactNode
  /** Resets the error state when this value changes (e.g., location.pathname). */
  resetKey: string
}

interface RouteErrorBoundaryState {
  hasError: boolean
  prevResetKey: string
}

export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = {
    hasError: false,
    prevResetKey: this.props.resetKey,
  }

  static getDerivedStateFromError(): Pick<RouteErrorBoundaryState, 'hasError'> {
    return { hasError: true }
  }

  static getDerivedStateFromProps(
    props: RouteErrorBoundaryProps,
    state: RouteErrorBoundaryState
  ): RouteErrorBoundaryState | null {
    if (props.resetKey !== state.prevResetKey) {
      return {
        hasError: false,
        prevResetKey: props.resetKey,
      }
    }
    return null
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('RouteErrorBoundary caught a route error:', error, info)
  }

  private handleReload = () => {
    window.location.reload()
  }

  private handleReset = () => {
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      return (
        <Container className="flex-grow min-h-[60vh] py-32 flex flex-col items-center justify-center text-center">
          <div
            role="alert"
            aria-live="assertive"
            className="flex flex-col items-center space-y-4"
          >
            <span className="font-mono text-xs tracking-widest text-accent uppercase">
              Error
            </span>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-text-primary font-sans">
              Something went wrong
            </h1>
            <p className="text-xs md:text-sm text-text-secondary font-sans max-w-sm leading-relaxed">
              This page could not be displayed right now. Reload the page or return home to continue browsing.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98] text-xs px-4 py-2 cursor-pointer"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={this.handleReset}
                className="inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 border border-border-subtle bg-transparent text-text-primary hover:bg-surface hover:border-text-secondary active:scale-[0.98] text-xs px-4 py-2"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </Container>
      )
    }

    return this.props.children
  }
}

export default RouteErrorBoundary
