import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiCopy, FiCheck, FiArrowUpRight, FiMail } from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { contactItems, contact } from '../../data/contact';
import { useToast } from '../ui/Toast';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

const Field = ({ label, name, type = 'text', value, onChange, error, textarea }) => {
  const sharedCls = `peer w-full border bg-term-panel px-3 pb-2 pt-5 font-mono text-xs text-term-bright outline-none transition-all placeholder-transparent focus:border-accent focus:ring-1 focus:ring-accent-ring ${
    error ? 'border-red-400' : 'border-term-line'
  }`;
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          value={value}
          onChange={onChange}
          placeholder={label}
          className={sharedCls}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={label}
          className={sharedCls}
        />
      )}
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-3 top-1.5 origin-left bg-term-panel px-1 font-mono text-[9px] uppercase tracking-wider text-accent transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-[11px] peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-term-dim peer-focus:top-1.5 peer-focus:text-[9px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent"
      >
        &gt; {label}
      </label>
      {error && (
        <div className="mt-1 font-mono text-[10px] text-red-400">
          <span className="text-red-400/60">!</span> {error}
        </div>
      )}
    </div>
  );
};

const ContactItem = ({ item }) => {
  const Icon = item.icon;
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.value);
      setCopied(true);
      toast.success(`${item.label} copied to clipboard`);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      toast.error('Could not copy to clipboard');
    }
  };

  const content = (
    <>
      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-accent/40 bg-accent/5 text-accent transition-all group-hover:bg-accent group-hover:text-term-bg">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-mono text-[10px] uppercase tracking-wider text-term-dim">
          &gt; {item.label}
        </div>
        <div className="truncate font-mono text-xs font-medium text-term-bright transition-colors group-hover:text-accent">
          {item.value}
        </div>
      </div>
      {item.copyable ? (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            copy();
          }}
          aria-label={`Copy ${item.label}`}
          className="ml-2 inline-flex h-8 w-8 items-center justify-center border border-term-line text-term-muted transition-all hover:border-accent hover:text-accent"
        >
          {copied ? <FiCheck className="h-3.5 w-3.5 text-accent" /> : <FiCopy className="h-3.5 w-3.5" />}
        </button>
      ) : item.href ? (
        <FiArrowUpRight className="ml-2 h-4 w-4 shrink-0 text-term-dim transition-all group-hover:text-accent" />
      ) : null}
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target={item.external ? '_blank' : undefined}
        rel="noreferrer"
        className="group flex items-center gap-3 border border-term-line bg-term-panel p-3 transition-all hover:border-accent/60"
      >
        {content}
      </a>
    );
  }
  return (
    <div className="group flex items-center gap-3 border border-term-line bg-term-panel p-3">
      {content}
    </div>
  );
};

export const Contact = () => {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((er) => ({ ...er, [e.target.name]: undefined }));
    }
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'name required';
    if (!form.email.trim()) e.email = 'email required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'invalid email format';
    if (!form.message.trim()) e.message = 'message required';
    else if (form.message.trim().length < 10) e.message = 'a few more words?';
    return e;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Message sent. I'll reply within 24 hours.");
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 700);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <SectionTitle
          path="/contacts"
          title="open ./contact.sh"
          description="Have a project, or just want to chat about Laravel, React, or the web? Drop a message â€” I usually reply within a day."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left: details */}
          <motion.div
            variants={stagger(0.05, 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-2 lg:col-span-5"
          >
            <motion.div
              variants={fadeUp}
              className="border border-accent/40 bg-accent/5 p-5"
            >
              <h3 className="font-mono text-base font-bold text-term-bright">
                <span className="text-accent">&gt; </span>
                let's build something amazing together
              </h3>
              <p className="mt-2 font-mono text-xs leading-relaxed text-term-muted">
                <span className="text-term-dim">// </span>
                Limited slots each quarter to keep quality high. Reach out â€” let's see
                if we're a fit.
              </p>
              <Button
                as="a"
                href={`mailto:${contact.email}`}
                variant="primary"
                size="sm"
                className="mt-4"
              >
                <FiMail className="h-3 w-3" />
                [ email_me ]
                <FiArrowUpRight className="h-3 w-3" />
              </Button>
            </motion.div>

            <div className="space-y-2 pt-2">
              {contactItems.map((item) => (
                <motion.div key={item.label} variants={fadeUp}>
                  <ContactItem item={item} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            onSubmit={onSubmit}
            noValidate
            className="lg:col-span-7"
          >
            <div className="term-box">
              <div className="term-header">
                <FiSend className="h-3.5 w-3.5" />
                <span>compose ./message.txt</span>
              </div>
              <div className="p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="your_name" name="name" value={form.name} onChange={onChange} error={errors.name} />
                  <Field label="your_email" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} />
                </div>
                <div className="mt-4">
                  <Field label="subject" name="subject" value={form.subject} onChange={onChange} />
                </div>
                <div className="mt-4">
                  <Field label="message" name="message" value={form.message} onChange={onChange} error={errors.message} textarea />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[10px] text-term-dim">
                    <span className="text-accent">$</span> replies usually within 24h
                  </p>
                  <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="h-3 w-3 animate-spin border border-accent/40 border-t-accent" />
                        sendingâ€¦
                      </>
                    ) : (
                      <>
                        <FiSend className="h-3.5 w-3.5" />
                        [ send_message ]
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
