import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "お問い合わせ | 有限会社コウユウ社",
  description: "有限会社コウユウ社へのお問い合わせはこちらのフォームからお送りください。",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      <section className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 py-10 md:py-12 px-4 text-center">
        <p className="text-sm font-semibold tracking-[0.3em] text-blue-100 mb-2">CONTACT</p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">お問い合わせ</h1>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-10 md:py-14">
        <div className="text-center text-gray-600 leading-loose mb-8 md:mb-12">
          <p>
            弊社にご関心をお持ちいただきまして、誠にありがとうございます。
            <br className="hidden md:inline" />
            ご意見・ご相談、システム開発やITセミナーのご依頼など、お気軽にお問い合わせください。
            <br className="hidden md:inline" />
            お問い合わせ内容を確認のうえ、担当者よりご連絡いたします。
          </p>
          <p className="mt-6 text-sm">
            いただいた個人情報は、お問い合わせへの回答とご連絡のためにのみ利用し、
            <br className="hidden md:inline" />
            ご本人の同意なく第三者に提供することはありません。
          </p>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
