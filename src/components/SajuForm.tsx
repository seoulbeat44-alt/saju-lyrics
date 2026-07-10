"use client";

import { FormEvent, useState } from "react";
import {
  initialFormInput,
  parseFormInput,
  type CalendarType,
  type Gender,
  type SajuFormInput,
} from "@/types/saju";

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 100 }, (_, i) => CURRENT_YEAR - i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = Array.from({ length: 60 }, (_, i) => i);

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string | number; label: string }[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="h-11 w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 text-sm text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function SajuForm() {
  const [form, setForm] = useState<SajuFormInput>(initialFormInput);
  const [error, setError] = useState<string | null>(null);

  const updateField = <K extends keyof SajuFormInput>(
    key: K,
    value: SajuFormInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsed = parseFormInput(form);
    if (!parsed) {
      setError("필수 항목을 모두 입력해 주세요.");
      return;
    }

    if (parsed.knowsBirthTime && (parsed.hour === undefined || parsed.minute === undefined)) {
      setError("태어난 시간을 선택해 주세요.");
      return;
    }

    console.log("사주 입력값:", parsed);
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-white">생년월일</h2>
          <p className="mt-1 text-sm text-slate-400">
            {form.calendarType === "solar"
              ? "양력 기준으로 입력해 주세요."
              : "음력 기준으로 입력해 주세요."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: "solar", label: "양력" },
              { value: "lunar", label: "음력" },
            ] as const
          ).map((option) => {
            const selected = form.calendarType === option.value;
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center justify-center rounded-lg border px-4 py-3 text-sm font-medium transition ${
                  selected
                    ? "border-violet-500 bg-violet-500/15 text-violet-200"
                    : "border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600"
                }`}
              >
                <input
                  type="radio"
                  name="calendarType"
                  value={option.value}
                  checked={selected}
                  onChange={() =>
                    updateField("calendarType", option.value as CalendarType)
                  }
                  className="sr-only"
                />
                {option.label}
              </label>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <SelectField
            id="year"
            label="연"
            value={form.year}
            onChange={(v) => updateField("year", v)}
            options={YEARS.map((y) => ({ value: y, label: `${y}년` }))}
            placeholder="연도"
            required
          />
          <SelectField
            id="month"
            label="월"
            value={form.month}
            onChange={(v) => updateField("month", v)}
            options={MONTHS.map((m) => ({
              value: m,
              label: `${m}월`,
            }))}
            placeholder="월"
            required
          />
          <SelectField
            id="day"
            label="일"
            value={form.day}
            onChange={(v) => updateField("day", v)}
            options={DAYS.map((d) => ({
              value: d,
              label: `${d}일`,
            }))}
            placeholder="일"
            required
          />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">태어난 시간</h2>
            <p className="mt-1 text-sm text-slate-400">선택 사항입니다.</p>
          </div>
          <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={form.knowsBirthTime}
              onChange={(e) => updateField("knowsBirthTime", e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-violet-500 focus:ring-violet-500/30"
            />
            시간 입력
          </label>
        </div>

        {form.knowsBirthTime && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <SelectField
              id="hour"
              label="시"
              value={form.hour}
              onChange={(v) => updateField("hour", v)}
              options={HOURS.map((h) => ({
                value: h,
                label: `${String(h).padStart(2, "0")}시`,
              }))}
              placeholder="시"
              required
            />
            <SelectField
              id="minute"
              label="분"
              value={form.minute}
              onChange={(v) => updateField("minute", v)}
              options={MINUTES.map((m) => ({
                value: m,
                label: `${String(m).padStart(2, "0")}분`,
              }))}
              placeholder="분"
              required
            />
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-white">성별</h2>
          <p className="mt-1 text-sm text-slate-400">사주 해석에 사용됩니다.</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: "male", label: "남성" },
              { value: "female", label: "여성" },
            ] as const
          ).map((option) => {
            const selected = form.gender === option.value;
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center justify-center rounded-lg border px-4 py-3 text-sm font-medium transition ${
                  selected
                    ? "border-violet-500 bg-violet-500/15 text-violet-200"
                    : "border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600"
                }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value={option.value}
                  checked={selected}
                  onChange={() => updateField("gender", option.value as Gender)}
                  className="sr-only"
                  required
                />
                {option.label}
              </label>
            );
          })}
        </div>
      </section>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:from-violet-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-slate-950 active:scale-[0.98]"
      >
        가사 생성하기
      </button>
    </form>
  );
}
