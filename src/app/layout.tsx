import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";
import { Poppins } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingProvider from "./providers/LoadingProvider";
import { AuthProvider } from "./context/AuthContext";
import { ModalProvider } from "./components/Modal/ModalProvider";
import WhatsAppButton from "./components/WhatsappButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "Craftedmart Agency",
  description:
    "Craftedmart Agency provides web development, UI/UX design, branding, and SEO services to help businesses grow with modern, high-performing websites.",
  icons: {
    icon: "/logo.png",
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* LCP Image Preload */}
        <link
          rel="preload"
          as="image"
          href="/banner.png" // your live image site path
          fetchPriority="high"
        />
        {/* Facebook Domain Verification Code */}
        <meta
          name="facebook-domain-verification"
          content="t0xjxmtg0hgj22j09kua2d10lwi3gk"
        />
      </head>
      <GoogleTagManager gtmId="GTM-PPRWMG8N" />

      {/* Meta Pixel Script */}
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n.ready=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />

      <body
        className={`${poppins.className} antialiased mt-24 bg-[url('/background.png')] bg-cover bg-center bg-no-repeat bg-fixed top-6 z-20`}
      >
        <AuthProvider>
          <ModalProvider>
            <LoadingProvider>
              <Navbar />
              <main>{children}</main>
              <WhatsAppButton />
              <Footer />
            </LoadingProvider>
          </ModalProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
