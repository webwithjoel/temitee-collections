export default function OptionGroup({ group, selectedId, onSelect }) {
  return (
    <fieldset>
      <legend className="mb-3 flex items-center gap-2 text-sm font-semibold">
        {group.label}
        {group.required && <span className="text-[10px] uppercase tracking-wider text-rose">Required</span>}
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {group.choices.map((choice) => {
          const selected = selectedId === choice.id
          return (
            <button
              key={choice.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(choice.id)}
              className={`flex min-h-12 items-center gap-2 rounded-xl border px-3 text-left text-xs font-medium ${
                selected ? 'border-gold-deep bg-gold-soft/35' : 'border-gold-soft bg-ivory'
              }`}
            >
              {choice.swatch && (
                <span
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 rounded-full border border-ink/20"
                  style={{ backgroundColor: choice.swatch }}
                />
              )}
              <span>{choice.label}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
