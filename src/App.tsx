import { Certification } from "./components/Certification"
import { Education } from "./components/Education"
import { Intro } from "./components/Intro"
import { Navigation } from "./components/Navigation"
import { Projects } from "./components/Projects"
import { Work } from "./components/Work"

function App() {
  return (
    <>
      <Navigation />
      <main id="main-content" role="main">
        <Intro />
        <Work />
        <Projects />
        <Education />
        <Certification />
      </main>
      <footer className="border-t">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Luiz Gustavo – Desenvolvedor Frontend e Full Stack.
        </div>
      </footer>
    </>
  )
}

export default App
