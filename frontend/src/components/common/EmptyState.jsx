export default function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="grid min-h-44 place-items-center rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center">
      <div>
        {Icon && <Icon className="mx-auto mb-3 h-7 w-7 text-muted-foreground" />}
        <h3 className="font-semibold">{title}</h3>
        {description && (
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
