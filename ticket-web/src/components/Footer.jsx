import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="border-t border-border bg-background" id="about">
      <div className="container mx-auto px-2 py-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              MuseGo!
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              致力於保存、研究與展示人類文化遺產，為社會大眾提供優質的文化教育體驗。
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">快速連結</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  展覽資訊
                </Link>
              </li>
              <li>
                <Link
                  to="/tickets"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  購票服務
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  參觀資訊
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  關於我們
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">服務項目</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  團體預約
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  教育推廣
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  場地租借
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  會員服務
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">聯絡我們</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>電話：(02) 1234-5678</li>
              <li>傳真：(02) 1234-5679</li>
              <li>信箱：info@museum.tw</li>
              <li>地址：台北市中正區博物館路1號</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 MuseGo!. 版權所有.</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
