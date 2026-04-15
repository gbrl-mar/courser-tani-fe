import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedCourses } from './components/FeaturedCourses';
import { CategorySection } from './components/CategorySection';
import { InstructorsSection, TestimonialsSection } from './components/InstructorsSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CategorySection />
        <FeaturedCourses />
        <InstructorsSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  )
}

export default App
