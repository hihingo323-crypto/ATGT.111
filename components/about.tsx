export default function About() {
  return (
    <section className="border-t border-border bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h3 className="text-3xl font-bold text-primary">Giới thiệu</h3>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-blue-50 p-6 overflow-hidden">
            <img
              src="/ai-chatbot-interface-helping-with-traffic-safety-q.jpg"
              alt="Chúng tôi là ai"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="mb-3 text-lg font-semibold text-primary">Chúng tôi là ai</h4>
            <p className="text-foreground leading-relaxed">
              Trợ lý Ảo An toàn Giao thông là một AI thông minh và thân thiện, được thiết kế để hỗ trợ bạn hiểu rõ hơn
              về các quy tắc giao thông, mẹo lái xe an toàn và các kiến thức quan trọng để bảo vệ bản thân trên đường.
            </p>
          </div>
          <div className="rounded-lg bg-blue-50 p-6 overflow-hidden">
            <img
              src="/safe-driving-tips-defensive-driving-training-on-ro.jpg"
              alt="Chúng tôi giúp gì"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h4 className="mb-3 text-lg font-semibold text-primary">Chúng tôi giúp gì</h4>
            <p className="text-foreground leading-relaxed">
              Cung cấp hướng dẫn chi tiết về an toàn giao thông, giải đáp thắc mắc về quy định, chia sẻ mẹo lái xe an
              toàn và giúp bạn phát triển ý thức trách nhiệm khi tham gia giao thông.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-white p-8">
          <h4 className="text-xl font-semibold text-primary mb-8">Tính năng chính</h4>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4">
              <img
                src="/traffic-rules-regulation-icon-blue.jpg"
                alt="Quy tắc giao thông"
                className="h-16 w-16 rounded-lg flex-shrink-0"
              />
              <div>
                <h5 className="font-semibold text-primary mb-1">Quy tắc giao thông</h5>
                <p className="text-foreground text-sm">Cung cấp kiến thức về các quy tắc giao thông</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <img
                src="/safe-driving-tips-techniques-icon.jpg"
                alt="Mẹo lái xe an toàn"
                className="h-16 w-16 rounded-lg flex-shrink-0"
              />
              <div>
                <h5 className="font-semibold text-primary mb-1">Mẹo lái xe</h5>
                <p className="text-foreground text-sm">Chia sẻ mẹo lái xe an toàn và hiệu quả</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <img
                src="/question-answer-support-help-icon.jpg"
                alt="Giải đáp câu hỏi"
                className="h-16 w-16 rounded-lg flex-shrink-0"
              />
              <div>
                <h5 className="font-semibold text-primary mb-1">Hỏi đáp</h5>
                <p className="text-foreground text-sm">Giải đáp các câu hỏi về an toàn giao thông</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <img src="/24-7-support-customer-service-icon.jpg" alt="Hỗ trợ 24/7" className="h-16 w-16 rounded-lg flex-shrink-0" />
              <div>
                <h5 className="font-semibold text-primary mb-1">Hỗ trợ 24/7</h5>
                <p className="text-foreground text-sm">Hỗ trợ 24/7 bằng tiếng Việt</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
