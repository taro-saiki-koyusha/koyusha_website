import Link from "next/link";

export type Feature = {
  icon: string;
  title: string;
  description: string;
  group?: string;
};

export type SystemIntroProps = {
  category: string;
  name: string;
  catchCopy: string;
  lead: string;
  gradient: string;
  accentText: string;
  accentBar?: string;
  image: { src: string; alt: string };
  problems: string[];
  features: Feature[];
  users: { title: string; description: string }[];
  points: { title: string; description: string }[];
  gallery?: { src: string; alt: string; title: string; description: string; note?: string }[];
};

function groupFeatures(features: Feature[]): [string, Feature[]][] {
  const groups = new Map<string, Feature[]>();
  for (const f of features) {
    const key = f.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), f]);
  }
  return [...groups.entries()];
}

export default function SystemIntro({
  category,
  name,
  catchCopy,
  lead,
  gradient,
  accentText,
  accentBar = "bg-blue-600",
  image,
  problems,
  features,
  users,
  points,
  gallery = [],
}: SystemIntroProps) {
  return (
    <div className="flex flex-col items-center w-full">
      {/* ヒーロー */}
      <section className={`w-full bg-gradient-to-r ${gradient} py-10 md:py-12 px-4`}>
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-white/80 mb-6">
            <Link href="/" className="hover:text-white transition">ホーム</Link>
            <span className="mx-2">/</span>
            <Link href="/#systems" className="hover:text-white transition">開発実績</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{category}</span>
          </nav>
          <p className="inline-block bg-white/20 text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
            {category}
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            {catchCopy}
          </h1>
          <p className="text-white/90 text-lg max-w-3xl leading-relaxed">{lead}</p>
        </div>
      </section>

      <div className="w-full max-w-5xl mx-auto px-4 py-10 md:py-14 space-y-12 md:space-y-16">
        {/* 概要と画面サンプル */}
        <section className="grid md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-3">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">
              {name}とは
            </h2>
            <h3 className="text-xl font-bold text-gray-800 mb-4">こんな課題はありませんか？</h3>
            <ul className="space-y-3 mb-8">
              {problems.map((p) => (
                <li
                  key={p}
                  className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-gray-700 flex gap-3"
                >
                  <span className={`${accentText} font-bold`}>✓</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-6">
              {points.map((pt) => (
                <div key={pt.title}>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{pt.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{pt.description}</p>
                </div>
              ))}
            </div>
          </div>
          <figure className="md:col-span-2 flex flex-col items-center">
            <div className="w-full max-w-xs rounded-[2rem] border-8 border-gray-800 bg-gray-800 shadow-xl overflow-hidden">
              <img src={image.src} alt={image.alt} className="w-full h-auto block" loading="lazy" />
            </div>
            <figcaption className="text-xs text-gray-500 mt-4 text-center leading-relaxed">
              画面イメージ（スマートフォン表示）
              <br />
              ※サンプル画面です。団体名・氏名・地名・金額等はすべて架空のものです。
            </figcaption>
          </figure>
        </section>

        {/* 主な機能 */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">主な機能</h2>
          <div className="space-y-6 md:space-y-10">
            {groupFeatures(features).map(([group, items]) => (
              <div key={group || "all"}>
                {group && (
                  <h3 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2">
                    <span className={`inline-block w-1.5 h-6 rounded ${accentBar}`} />
                    {group}
                  </h3>
                )}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((f) => (
                    <div key={f.title} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                      <div className="text-3xl mb-3">{f.icon}</div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 画面サンプル（PC表示） */}
        {gallery.length > 0 && (
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">画面サンプル</h2>
            <div className="space-y-8 md:space-y-12">
              {gallery.map((g) => (
                <figure key={g.src}>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{g.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{g.description}</p>
                  <div className="rounded-xl border border-gray-200 bg-white shadow-md overflow-hidden">
                    <img src={g.src} alt={g.alt} className="w-full h-auto block" loading="lazy" />
                  </div>
                  <figcaption className="text-xs text-gray-500 mt-3 text-center">
                    {g.note ?? "※サンプル画面です。氏名・地番・面積等は架空の値です。"}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* 利用者 */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 border-b-2 border-gray-200 pb-2">ご利用いただく方</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody>
                {users.map((u, i) => (
                  <tr key={u.title} className={i < users.length - 1 ? "border-b border-gray-100" : ""}>
                    <th className="w-1/3 py-3 px-4 md:py-4 md:px-6 bg-gray-50 text-gray-700 font-semibold align-top">{u.title}</th>
                    <td className="py-3 px-4 md:py-4 md:px-6 text-gray-600">{u.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* お問い合わせ導線 */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-12 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">導入・カスタマイズのご相談</h2>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8">
            組織の規模や運用ルールに合わせた画面・帳票のカスタマイズにも対応します。
            デモのご依頼や導入のご相談は、お気軽にお問い合わせください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#company"
              className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              会社概要を見る
            </Link>
            <Link
              href="/#systems"
              className="inline-block bg-gray-100 text-gray-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-200 transition"
            >
              ほかのシステムを見る
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
