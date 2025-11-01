export default function Header() {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-bold">
              ✓
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Trợ lý Ảo An toàn Giao thông</h1>
              <p className="text-sm text-muted-foreground">Your Traffic Safety Companion</p>
            </div>
          </div>
          <nav className="hidden gap-8 md:flex">
            <a href="#about" className="text-sm font-medium text-foreground hover:text-primary">
              Giới thiệu
            </a>
            <a href="#chat" className="text-sm font-medium text-foreground hover:text-primary">
              Trợ lý
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
