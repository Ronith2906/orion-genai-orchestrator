import "./globals.css";

export const metadata = { 
  title: "Orion", 
  description: "Autonomous GenAI Orchestrator" 
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}



