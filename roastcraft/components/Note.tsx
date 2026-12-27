type NoteProps = {
  note: string;
  span: string;
};

export default function Quote({ note, span }: NoteProps) {
  return (
    <section className="px-6 py-20 md:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-amber-700/20 bg-[#1c1712] px-8 py-12 text-center md:px-16">
        <p className="mx-auto mb-8 max-w-3xl text-xl leading-9 text-gray-200 md:text-2xl">
          &quot;
          {note}
          &quot;
        </p>

        <div>
          <p className="mt-2 text-sm text-amber-500">{span}</p>
        </div>
      </div>
    </section>
  );
}
