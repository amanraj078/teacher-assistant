import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import App from "./App";
import { store } from "./app/store";
import "./index.css";
import ErrorBoundary from "./components/shared/ErrorBoundary";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <ErrorBoundary>
                        <App />
                        <Toaster
                            position="top-right"
                            toastOptions={{
                                style: {
                                    background: "#18181b",
                                    color: "#fafafa",
                                    border: "1px solid #27272a",
                                },
                            }}
                        />
                    </ErrorBoundary>
                </BrowserRouter>
            </QueryClientProvider>
        </Provider>
    </React.StrictMode>,
);
