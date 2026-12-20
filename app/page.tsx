import { CircularMarquee } from "@/components/home/CircularMarquee";
import { DemoExam } from "@/components/home/DemoExam";
import { Faq } from "@/components/home/FAQ";
import { Features } from "@/components/home/Features";
import { Footer } from "@/components/home/Footer";
import { Hero } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { JobCategories } from "@/components/home/JobCategories";
import Navbar from "@/components/home/Navbar";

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
