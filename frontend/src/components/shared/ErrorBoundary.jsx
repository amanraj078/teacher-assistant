import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError() {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error) {
        console.error(error);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6">
                    <div className="max-w-md text-center">
                        <h1 className="text-2xl font-bold">
                            Something went wrong
                        </h1>

                        <p className="mt-3 text-zinc-400">
                            The application encountered an unexpected error.
                        </p>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
