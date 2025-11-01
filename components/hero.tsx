export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 to-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <img
              src="/traffic-safety-ai-assistant-smart-technology-helpi.jpg"
              alt="Trợ lý AI An toàn Giao thông"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
          <div className="order-1 md:order-2 text-center md:text-left">
            <h2 className="text-5xl font-bold text-primary sm:text-6xl">An toàn Giao thông</h2>
            <p className="mt-6 text-xl text-muted-foreground sm:text-2xl">
              Nâng cao kiến thức và kỹ năng lái xe an toàn của bạn
            </p>
            <p className="mt-4 text-lg text-foreground">Hỗ trợ sinh viên và mọi người tìm hiểu về an toàn giao thông</p>
            <div className="mt-12">
              <div className="inline-block rounded-2xl bg-white p-1 shadow-lg">
                <a
                  href="#chat"
                  className="block rounded-xl bg-primary px-8 py-3 text-white font-semibold hover:bg-primary/90 transition-colors"
                >
                  Bắt đầu trò chuyện ngay
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
