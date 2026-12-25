import { Countdown } from "@/components/Countdown";
import { Details } from "@/components/Details";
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
      <main>
        <Hero />
        <Countdown />
        <Details />
        <Quote />
        <Hosts />
        <RsvpForm />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
