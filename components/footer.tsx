export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h4 className="font-semibold text-primary mb-4">Về chúng tôi</h4>
            <p className="text-sm text-muted-foreground">
              Trợ lý Ảo An toàn Giao thông - Hỗ trợ bạn nâng cao kiến thức an toàn giao thông.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-primary mb-4">Liên kết</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary">
                  Trang chủ
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="#chat" className="hover:text-primary">
                  Trợ lý
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-primary mb-4">Liên hệ</h4>
            <p className="text-sm text-muted-foreground">Hỗ trợ: support@antoangiaothong.vn</p>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Trợ lý Ảo An toàn Giao thông. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
