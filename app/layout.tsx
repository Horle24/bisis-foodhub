import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Bisi's FoodHub - Order from Multiple Restaurants",
  description: "Order fresh food from various restaurants delivered to your door. Soups, rice dishes, grills, and more from Lagos, Nigeria.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{
        height: '100%',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale'
      }}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Georgia, serif',
        backgroundColor: '#0f0800',
        color: '#fdf6ec'
      }}>
        <CartProvider>
          <Navbar />
          <main style={{ flex: 1, paddingTop: '0' }}>
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}