import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import ChatbotSection from "@/components/chatbot-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <ChatbotSection />
      <Footer />
    </main>
  )
}
