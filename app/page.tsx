import Link from "next/link";
import { client } from "../libs/microcms";

export type News = {
  id: string;
  title: string;
  content: string;
  publishedAt: string;
};

export default async function Home() {
  // お知らせを最新3件だけ取得するように設定
  const data = await client.getList<News>({ 
    endpoint: "news",
    queries: { limit: 3 }
  });

  return (
    <div className="flex flex-col items-center w-full">
      
      {/* メインビジュアル（ヒーローセクション） */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 py-10 md:py-16 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6 tracking-tight">
          テクノロジーと農業で、<br className="md:hidden" />新たな価値を創造する
        </h1>
        <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
          システム開発の確かな技術力と、持続可能な農業生産を通じて、地域社会と未来に貢献します。
        </p>
      </section>

      <div className="w-full max-w-5xl mx-auto px-4 py-10 md:py-14 space-y-12 md:space-y-16">
        
        {/* お知らせセクション（microCMS連携） */}
        <section id="news" className="w-full scroll-mt-24">
          <div className="flex items-end justify-between mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">最新のお知らせ</h2>
          </div>
          <ul className="space-y-3 md:space-y-6">
            {data.contents.map((news) => (
              <li key={news.id} className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="text-sm text-blue-600 font-semibold mb-2">
                  {new Date(news.publishedAt).toLocaleDateString('ja-JP')}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{news.title}</h3>
                {news.content && (
                  <div
                    className="prose prose-sm text-gray-600 line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: news.content }}
                  />
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* 事業内容セクション */}
        <section id="business" className="w-full scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">事業内容</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-white p-5 md:p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="text-3xl md:text-4xl mb-2 md:mb-4">💻</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-4">システム開発・ITコンサルティング</h3>
              <p className="text-gray-600 leading-relaxed">
                Java、Spring Boot、Python等を用いた業務システムの設計・開発から、AWSを活用したインフラ構築まで、要件に合わせた最適なソリューションを提供します。
              </p>
            </div>
            <div className="bg-white p-5 md:p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="text-3xl md:text-4xl mb-2 md:mb-4">🌾</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-4">農業生産・スマート農業</h3>
              <p className="text-gray-600 leading-relaxed">
                新潟県柏崎市の豊かな自然を活かし、「新之助」や「コシヒカリ」などの高品質な水稲栽培を行っています。IT技術を活用したデータ駆動型の農業経営を実践しています。
              </p>
            </div>
            <div className="bg-white p-5 md:p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="text-3xl md:text-4xl mb-2 md:mb-4">🎓</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-4">ITセミナー・人材育成</h3>
              <p className="text-gray-600 leading-relaxed">
                システム開発の現場で培った経験をもとに、プログラミング、AI活用、ITの基礎知識に関するセミナーや研修を行っています。参加者のレベルや目的に合わせて、内容をカスタマイズします。
              </p>
            </div>
          </div>
        </section>

        {/* 開発実績セクション */}
        <section id="systems" className="w-full scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">開発実績</h2>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <Link
              href="/systems/subsidy"
              className="group bg-white p-5 md:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition block"
            >
              <div className="text-sm text-green-600 font-semibold mb-2">交付金申請支援</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-4">交付金申請支援システム</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                多面的機能支払交付金の活動記録・作業実績・報酬額をスマートフォンで管理。支払区分別の集計や予算残額の把握を自動化し、活動組織の事務負担を軽くします。
              </p>
              <span className="text-blue-600 font-semibold group-hover:underline">詳しく見る →</span>
            </Link>
            <Link
              href="/systems/farming"
              className="group bg-white p-5 md:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition block"
            >
              <div className="text-sm text-amber-600 font-semibold mb-2">農業支援</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-4">営農管理システム</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                農作業の予定・お知らせ・よく使う情報をひとつのダッシュボードに集約。メンバー全員が同じ情報を見ながら動ける、農業法人のための営農管理システムです。
              </p>
              <span className="text-blue-600 font-semibold group-hover:underline">詳しく見る →</span>
            </Link>
            <Link
              href="/systems/election"
              className="group bg-white p-5 md:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition block"
            >
              <div className="text-sm text-indigo-700 font-semibold mb-2">選挙・後援会支援</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-4">選挙管理システム</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                後援会の名簿・行事・あいさつ回りから、告示日に向けた工程表、組織図、ボランティア、SNS、会計までをひとつに。陣営の仕事を全員で共有できる選挙管理システムです。
              </p>
              <span className="text-blue-600 font-semibold group-hover:underline">詳しく見る →</span>
            </Link>
          </div>
        </section>

        {/* 会社概要セクション */}
        <section id="company" className="w-full scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">会社概要</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody>
                <tr className="border-b border-gray-100">
                  <th className="w-1/3 py-3 px-4 md:py-4 md:px-6 bg-gray-50 text-gray-700 font-semibold">会社名</th>
                  <td className="py-3 px-4 md:py-4 md:px-6 text-gray-600">有限会社コウユウ社</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-3 px-4 md:py-4 md:px-6 bg-gray-50 text-gray-700 font-semibold">代表者</th>
                  <td className="py-3 px-4 md:py-4 md:px-6 text-gray-600">代表取締役　齋木 太郎</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-3 px-4 md:py-4 md:px-6 bg-gray-50 text-gray-700 font-semibold">設立年月</th>
                  <td className="py-3 px-4 md:py-4 md:px-6 text-gray-600">1995年9月29日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-3 px-4 md:py-4 md:px-6 bg-gray-50 text-gray-700 font-semibold">所在地</th>
                  <td className="py-3 px-4 md:py-4 md:px-6 text-gray-600">〒949-4127 新潟県柏崎市西山町鎌田1528</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
}