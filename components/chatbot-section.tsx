"use client"

import { useState } from "react"

export default function ChatbotSection() {
  const [isChatOpen, setIsChatOpen] = useState(true)

  return (
    <section
      id="chat"
      className="border-t border-border bg-gradient-to-b from-blue-50 to-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h3 className="text-3xl font-bold text-primary text-center mb-12">Hỏi trợ lý của bạn ngay bây giờ</h3>

        <div className="flex flex-col items-center gap-8">
          {/* Chatbot Window */}
          <div className="w-full max-w-md">
            <div className="rounded-lg border-2 border-primary bg-white shadow-xl overflow-hidden">
              {/* Header */}
              <div className="bg-primary px-4 py-3 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-white text-primary flex items-center justify-center font-bold">
                      ✓
                    </div>
                    <div>
                      <h4 className="font-semibold">Trợ lý An toàn Giao thông</h4>
                      <p className="text-xs text-blue-100">Sẵn sàng giúp bạn</p>
                    </div>
                  </div>
                  <button onClick={() => setIsChatOpen(!isChatOpen)} className="text-white hover:text-blue-100">
                    ×
                  </button>
                </div>
              </div>

              {/* Chat Body */}
              <div className="h-96 bg-white p-4 flex flex-col gap-4 overflow-y-auto">
                {/* Welcome Message */}
                <div className="flex gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    ✓
                  </div>
                  <div className="rounded-lg bg-blue-50 px-4 py-2 max-w-xs">
                    <p className="text-sm text-foreground">
                      Xin chào! Tôi là trợ lý ảo an toàn giao thông. Tôi có thể giúp bạn tìm hiểu về an toàn giao thông,
                      mẹo lái xe an toàn và trả lời các câu hỏi về quy định. Bạn cần giúp gì?
                    </p>
                  </div>
                </div>

                {/* Suggested Questions */}
                <div className="space-y-2 mt-4">
                  <p className="text-xs font-semibold text-muted-foreground">Gợi ý:</p>
                  <button className="w-full text-left rounded-lg border border-blue-200 bg-blue-50 p-2 text-sm text-foreground hover:bg-blue-100 transition-colors">
                    Mẹo lái xe an toàn vào ban đêm?
                  </button>
                  <button className="w-full text-left rounded-lg border border-blue-200 bg-blue-50 p-2 text-sm text-foreground hover:bg-blue-100 transition-colors">
                    Quy định về đội mũ bảo hiểm?
                  </button>
                  <button className="w-full text-left rounded-lg border border-blue-200 bg-blue-50 p-2 text-sm text-foreground hover:bg-blue-100 transition-colors">
                    Cách tránh tai nạn giao thông?
                  </button>
                </div>
              </div>

              {/* Input Area */}
              <div className="border-t border-border bg-white p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Nhập câu hỏi của bạn..."
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button className="rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90 transition-colors font-medium">
                    Gửi
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="w-full max-w-2xl rounded-lg bg-white border border-blue-200 p-8 text-center">
            <p className="text-foreground leading-relaxed">
              Trợ lý ảo của chúng tôi sẵn sàng trả lời tất cả các câu hỏi của bạn về an toàn giao thông, 24/7. Hãy bắt
              đầu cuộc hội thoại với trợ lý ngay bây giờ!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
