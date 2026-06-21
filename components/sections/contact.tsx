import { contact } from "@/lib/content";

const inputBase =
  "font-meta text-ink w-full border-0 border-b border-ink/40 bg-transparent pb-2 pt-1 text-[0.85rem] outline-none focus:border-ink";
const labelBase = "font-meta text-ink/70 mb-1 block text-[11px] uppercase tracking-[0.04em]";

export function Contact() {
  return (
    <section id="contact" className="bg-paper relative z-10 w-full px-[var(--gutter)] py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* yellow oval badge */}
        <div className="flex justify-center">
          <div className="bg-brand grid aspect-[16/10] w-full max-w-[560px] place-items-center rounded-[50%]">
            <span className="font-heading text-ink text-[clamp(2.8rem,7vw,6rem)] leading-none">
              {contact.badge}
            </span>
          </div>
        </div>

        {/* form */}
        <form className="mx-auto w-full max-w-[560px]">
          <p className="font-meta text-ink mb-4 text-[1.1rem]">{contact.fields.name}</p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <label className={labelBase}>{contact.fields.first}</label>
              <input type="text" className={inputBase} />
            </div>
            <div>
              <label className={labelBase}>{contact.fields.last}</label>
              <input type="text" className={inputBase} />
            </div>
          </div>

          <div className="mt-8">
            <label className={labelBase}>{contact.fields.email}</label>
            <input type="email" className={inputBase} />
          </div>

          <div className="mt-8">
            <label className={labelBase}>{contact.fields.subject}</label>
            <input type="text" className={inputBase} />
          </div>

          <div className="mt-8">
            <label className={labelBase}>{contact.fields.message}</label>
            <textarea rows={4} className={`${inputBase} resize-none`} />
          </div>

          <button
            type="submit"
            className="font-meta text-ink mt-10 w-full border border-ink py-4 text-[12px] font-bold tracking-[0.06em] transition-colors duration-300 hover:bg-ink hover:text-paper"
          >
            {contact.fields.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
