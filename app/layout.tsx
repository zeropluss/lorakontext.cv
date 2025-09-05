import Header from "@/components/header";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { createClient } from "@/utils/supabase/server";
import "./globals.css";

const baseUrl = process.env.BASE_URL
  ? `https://${process.env.BASE_URL}`
  : "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: "LoRA Kontext - Advanced AI Model Fine-Tuning & Context Understanding",
  description: "Master LoRA (Low-Rank Adaptation) techniques and context window optimization for AI models. Advanced training methods, parameter-efficient fine-tuning, and contextual AI applications.",
  keywords: "LoRA, Low-Rank Adaptation, Context Windows, AI Fine-Tuning, Machine Learning, Transformer Models, Parameter Efficiency, Context Understanding, AI Training",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let user = null;
  
  try {
    const supabase = await createClient();
    if (supabase) {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();
      user = authUser;
    }
  } catch (error) {
    console.warn("Supabase not configured:", error);
    // Continue without authentication
  }

  return (
    <html lang="zh" suppressHydrationWarning>
      <body className="bg-background text-foreground font-sans">
        <Providers>
          <div className="relative min-h-screen">
            <Header user={user} />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
