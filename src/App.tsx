import Hero from './components/Hero';
import { Architecture } from './components/home/Architecture';
import { Assistants, Api, Delivery, Partners } from './components/home/Chapters';
import Industries from './components/home/Industries';
import ContactSection from './components/ContactSection';
import './components/home/home.css';

export default function App() {
  return (
    <div className="tv-home">
      <Hero />
      <Architecture />
      <Assistants />
      <Api />
      <Industries />
      <Delivery />
      <Partners />
      <ContactSection />
    </div>
  );
}
