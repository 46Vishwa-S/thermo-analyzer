import "./globals.css";

export const metadata = {
  title: "Advanced Thermodynamic Cycle Analyzer & Heat System Calculator",
  description:
    "Multi-module thermodynamic analysis tool for cycles, heat exchangers, refrigeration, and heat transfer with rich visualizations."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[#fff7f0] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}

