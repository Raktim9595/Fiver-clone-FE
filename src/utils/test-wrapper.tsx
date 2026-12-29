import { type ReactNode } from 'react';
import { NotificationProvider } from '../providers/notification-provider';
import {
    render,
    renderHook,
    type RenderHookOptions,
    type RenderOptions,
} from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import theme from '../theme';

/** The providers from `main.tsx`, with a fresh query client that does not retry. */
export const createTestWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
            mutations: {
                retry: false,
            },
        },
    });

    const TestProviders = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            <NotificationProvider>
                <ThemeProvider theme={theme}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        {children}
                    </LocalizationProvider>
                </ThemeProvider>
            </NotificationProvider>
        </QueryClientProvider>
    );

    return TestProviders;
};

export const renderHookWithWrapper = <TResult, TProps>(
    hook: (props: TProps) => TResult,
    options?: Omit<RenderHookOptions<TProps>, 'wrapper'>,
) => {
    return renderHook(hook, {
        wrapper: createTestWrapper(),
        ...options,
    });
};

/** `render` for components. For routes, pass a `RouterProvider` as `ui`. */
export const renderWithWrapper = (ui: ReactNode, options?: Omit<RenderOptions, 'wrapper'>) => {
    return render(ui, {
        wrapper: createTestWrapper(),
        ...options,
    });
};
