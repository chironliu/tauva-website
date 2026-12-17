import Hero from './components/Hero';
import { Architecture } from './components/home/Architecture';
import { Questions } from './components/Questions';
import { Assistants, Delivery, Examples } from './components/home/Chapters';
import Industries from './components/home/Industries';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="tv-home">
      <Hero />
      <Assistants />
      <Industries />
      <Delivery />
      <Examples />
      <Architecture />
      <Questions page="" />
      <ContactSection />
    </div>
  );
}
