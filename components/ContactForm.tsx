"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTACT_FORM_ENDPOINT } from "@/libs/contact";

type FormValues = {
  company: string;
  name: string;
  email: string;
  message: string;
};

type Step = "input" | "confirm" | "sending" | "done" | "error";

const FIELDS: { key: keyof FormValues; label: string; required: boolean; type?: string }[] = [
  { key: "company", label: "御社名", required: false },
  { key: "name", label: "お名前", required: true },
  { key: "email", label: "メールアドレス", required: true, type: "email" },
  { key: "message", label: "お問い合わせ内容", required: true },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>({ company: "", name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [step, setStep] = useState<Step>("input");
  const [errorMessage, setErrorMessage] = useState("");

  const update = (key: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    for (const f of FIELDS) {
      if (f.required && !values[f.key].trim()) next[f.key] = `${f.label}を入力してください。`;
    }
    if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = "メールアドレスの形式が正しくありません。";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const toConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStep("confirm");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const send = async () => {
    if (!CONTACT_FORM_ENDPOINT) {
      setErrorMessage("お問い合わせフォームは現在準備中です。恐れ入りますが、しばらくしてから再度お試しください。");
      setStep("error");
      return;
    }
    setStep("sending");
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          御社名: values.company,
          お名前: values.name,
          email: values.email,
          お問い合わせ内容: values.message,
          _subject: "【コウユウ社サイト】お問い合わせ",
        }),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStep("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrorMessage("送信できませんでした。通信環境をご確認のうえ、もう一度お試しください。");
      setStep("error");
    }
  };

  if (step === "done") {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">送信が完了しました</h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          お問い合わせいただき、ありがとうございます。
          <br />
          内容を確認のうえ、担当者よりご連絡いたします。
        </p>
        <Link href="/" className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition">
          トップページへ戻る
        </Link>
      </div>
    );
  }

  if (step === "confirm" || step === "sending" || step === "error") {
    return (
      <div>
        <p className="text-center text-gray-700 mb-8">以下の内容で送信します。よろしければ「送信する」を押してください。</p>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-10">
          <table className="w-full text-left border-collapse">
            <tbody>
              {FIELDS.map((f, i) => (
                <tr key={f.key} className={i < FIELDS.length - 1 ? "border-b border-gray-100" : ""}>
                  <th className="w-1/3 py-4 px-6 bg-gray-50 text-gray-700 font-semibold align-top">{f.label}</th>
                  <td className="py-4 px-6 text-gray-700 whitespace-pre-wrap break-words">
                    {values[f.key] || <span className="text-gray-400">（未入力）</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {step === "error" && (
          <p className="text-center text-red-600 mb-6" role="alert">
            {errorMessage}
          </p>
        )}
        <div className="flex flex-col-reverse sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={() => setStep("input")}
            disabled={step === "sending"}
            className="px-10 py-4 rounded-lg border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-50 transition disabled:opacity-50"
          >
            入力画面に戻る
          </button>
          <button
            type="button"
            onClick={send}
            disabled={step === "sending"}
            className="px-10 py-4 rounded-lg bg-gray-900 text-white font-bold hover:bg-gray-700 transition disabled:opacity-50"
          >
            {step === "sending" ? "送信中…" : "送信する"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={toConfirm} noValidate className="space-y-8">
      {FIELDS.map((f) => (
        <div key={f.key}>
          <label htmlFor={f.key} className="block text-gray-700 font-semibold mb-2">
            {f.label}
            {f.required ? (
              <span className="ml-2 text-xs text-white bg-red-500 rounded px-1.5 py-0.5 align-middle">必須</span>
            ) : (
              <span className="ml-2 text-xs text-gray-500 bg-gray-200 rounded px-1.5 py-0.5 align-middle">任意</span>
            )}
          </label>
          {f.key === "message" ? (
            <textarea
              id={f.key}
              rows={10}
              value={values[f.key]}
              onChange={(e) => update(f.key, e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <input
              id={f.key}
              type={f.type ?? "text"}
              value={values[f.key]}
              onChange={(e) => update(f.key, e.target.value)}
              autoComplete={f.key === "email" ? "email" : f.key === "name" ? "name" : "organization"}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
          {errors[f.key] && <p className="text-sm text-red-600 mt-2">{errors[f.key]}</p>}
        </div>
      ))}
      <div className="text-center pt-4">
        <button type="submit" className="w-full sm:w-auto px-20 py-4 rounded-lg bg-gray-900 text-white font-bold hover:bg-gray-700 transition">
          確認画面へ
        </button>
      </div>
    </form>
  );
}
