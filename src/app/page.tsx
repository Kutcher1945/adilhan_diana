import { Countdown } from "@/components/Countdown";
import { Details } from "@/components/Details";
import { Envelope } from "@/components/Envelope";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Hosts } from "@/components/Hosts";
import { LanguageProvider } from "@/components/LanguageProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Quote } from "@/components/Quote";
import { RsvpForm } from "@/components/RsvpForm";

export default function Home() {
  return (
    <LanguageProvider>
      <LanguageSwitcher />
      <MusicPlayer />
      <Envelope>
        <main>
          <Hero />
          <div className="frieze" aria-hidden="true" />
          <Countdown />
          <Details />
          <Quote />
          <Hosts />
          <RsvpForm />
        </main>
        <div className="frieze" aria-hidden="true" />
        <Footer />
      </Envelope>
    </LanguageProvider>
  );
}
