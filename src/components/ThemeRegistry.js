'use client'; // This component renders on the client side

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { createTheme } from '@mui/material/styles';


const theme = createTheme({
    palette: {
        primary: {
            main: '#000000',
        },
    },
    // ... other theme customizations
});

export default function ThemeRegistry({ children }) {
    return (
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
            <ThemeProvider theme={theme}>
                <CssBaseline /> {/* Optional: MUI's CSS reset */}
                {children}
            </ThemeProvider>
        </AppRouterCacheProvider>
    );
}