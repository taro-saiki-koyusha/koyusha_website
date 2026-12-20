import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "有限会社コウユウ社",
  description: "テクノロジーと農業のスマートな融合",
  // ステップ1で配置した画像をファビコンとして設定
  icons: {
    icon: "/koyusha_com_icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.className} bg-gray-50 text-gray-900 font-sans`}>
        {/* ヘッダー */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            {/* ロゴ・会社名エリア（ここを修正しました） */}
            <div className="flex items-center">
              <img 
                src="/koyusha_com_icon.png" 
                alt="有限会社コウユウ社 アイコン" 
                className="h-10 w-auto mr-3 rounded-md" // 高さを揃え、少し角を丸くして余白を作る
              />
              <div className="text-xl font-bold text-gray-900 tracking-wider">
                有限会社コウユウ社
              </div>
            </div>

            <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
              <Link href="/" className="hover:text-blue-600 transition">ホーム</Link>
              <Link href="/#news" className="hover:text-blue-600 transition">お知らせ</Link>
              <Link href="/#business" className="hover:text-blue-600 transition">事業内容</Link>
              <Link href="/#systems" className="hover:text-blue-600 transition">開発実績</Link>
              <Link href="/#company" className="hover:text-blue-600 transition">会社概要</Link>
              <Link href="/contact" className="hover:text-blue-600 transition">お問い合わせ</Link>
            </nav>
          </div>
        </header>

        {/* メインコンテンツ */}
        <main>{children}</main>

        {/* フッター */}
        <footer className="bg-gray-800 text-white py-6 mt-12 md:mt-20">
          <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Koyusha Co., Ltd. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}