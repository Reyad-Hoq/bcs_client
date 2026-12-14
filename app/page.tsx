import { CircularMarquee } from "@/components/CircularMarquee";
import { DemoExam } from "@/components/DemoExam";
import { Faq } from "@/components/FAQ";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { JobCategories } from "@/components/JobCategories";
import Navbar from "@/components/Navbar";

// export default function Home() {
//   return (
//     <div>
//       <Navbar />
//       <CircularMarquee />
//       <DemoExam />
//       <Hero />
//       <HowItWorks />
//       <JobCategories />
//       <Features />
//       <Faq/>
//       <Footer />
//     </div>
//   );
// }
export default function TestPage() {
  // শুধু চেক করার জন্য সাময়িকভাবে এটি যোগ করুন
  throw new Error("Testing error boundary page!");

  return <div>Normal Content</div>;
}
