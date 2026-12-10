"use client";
import { useState, type FormEvent } from "react";
import { CircleCheck, ArrowUpRight } from "lucide-react";
import { Button, Input, Textarea } from "./ui";
import { useLocale } from "./locale";
import { CheckList, Eyebrow } from "./sections";
export function DemoPage() {
  const { t } = useLocale();
  const [prepared, setPrepared] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Connect demo requests to a verified contact endpoint before enabling live submissions.
    // Intentionally frontend-only: no details are sent or persisted.
    setPrepared(true);
  }
  return (
    <section className="page-section">
      <div className="site-container demo-layout">
        <div>
          <Eyebrow>{t.contactTag}</Eyebrow>
          <h1 className="demo-title">{t.contactTitle}</h1>
          <p className="section-body">{t.contactBody}</p>
          <CheckList items={t.contactPoints} />
          <p className="section-body">{t.legal}</p>
        </div>
        <form className="demo-form" onSubmit={handleSubmit}>
          {[0, 1, 2].map((i) => (
            <label className="form-field" key={i} htmlFor={`field-${i}`}>
              {t.fields[i]}
              <Input
                id={`field-${i}`}
                name={["name", "company", "role"][i]}
                placeholder={t.placeholders[i]}
                required
                maxLength={150}
              />
            </label>
          ))}
          <label className="form-field" htmlFor="portfolio">
            {t.fields[3]}
            <select id="portfolio" name="portfolio" required defaultValue="">
              <option value="" disabled>
                {t.placeholders[3]}
              </option>
              {t.portfolioOptions.map((o, i) => (
                <option key={i} value={i}>
                  {o}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field form-wide" htmlFor="message">
            {t.fields[4]}
            <Textarea
              id="message"
              name="message"
              placeholder={t.placeholders[4]}
              required
              maxLength={4000}
            />
          </label>
          <div className="form-wide">
            <Button type="submit" variant="cta" className="w-full">
              {t.submit}
              <ArrowUpRight />
            </Button>
          </div>
          <p className="form-wide form-note">{t.formNote}</p>
          {prepared && (
            <div className="form-result" role="status">
              <CircleCheck size={16} />
              <span>{t.formSuccess}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
