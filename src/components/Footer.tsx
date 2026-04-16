export default function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-8 mt-auto">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} ai-landing-page. Built with AutoDev AI 🤖</p>
      </div>
    </footer>
  )
}
