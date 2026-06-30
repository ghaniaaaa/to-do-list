import type { Metadata } from "next";
import { Poppins } from 'next/font/google';
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";

import { Box, ColorSchemeScript, Container, MantineProvider, Paper, createTheme } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { ModalsProvider } from "@mantine/modals";
import Navbar from "@/components/Navbar";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
});

const theme = createTheme({
  fontFamily: poppins.style.fontFamily,
});

export const metadata: Metadata = {
  title: "Todo App",
  description: "Get things done!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript />
      </head>
      <body suppressHydrationWarning className={poppins.className}>
        <MantineProvider theme={theme}>
          <Notifications position="top-center" zIndex={10000} containerWidth={400} />
          <ModalsProvider>
          <Box bg="gray.0" mih="100vh" py="xl">
            <Container size="sm">
             <Paper shadow="md" radius="lg" p="xl" withBorder bg="white">
              <Navbar />
              {children}
              </Paper>
              <Box ta="center" mt="md" c="dimmed" fz="xs">
                &copy; {new Date().getFullYear()} Todo App. All rights reserved.
              </Box>
            </Container>
          </Box>
          </ModalsProvider>
        </MantineProvider>
      </body>
    </html>
  );
}