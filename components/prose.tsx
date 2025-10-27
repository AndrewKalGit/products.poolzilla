export const ProseComponents = {
  h1: (props: any) => <h1 className="text-4xl font-bold text-foreground mt-8 mb-4" {...props} />,
  h2: (props: any) => <h2 className="text-2xl font-bold text-foreground mt-6 mb-4" {...props} />,
  h3: (props: any) => <h3 className="text-xl font-bold text-foreground mt-4 mb-2" {...props} />,
  p: (props: any) => <p className="text-foreground/80 leading-relaxed mb-4" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside space-y-2 mb-4 text-foreground/80" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside space-y-2 mb-4 text-foreground/80" {...props} />,
  li: (props: any) => <li className="text-foreground/80" {...props} />,
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-primary pl-4 py-2 my-4 italic text-foreground/70" {...props} />
  ),
  code: (props: any) => <code className="bg-muted px-2 py-1 rounded font-mono text-sm text-foreground" {...props} />,
  pre: (props: any) => <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4" {...props} />,
  a: (props: any) => <a className="text-primary hover:underline" {...props} />,
  img: (props: any) => <img className="w-full rounded-lg my-4" {...props} />,
  table: (props: any) => <table className="w-full border-collapse border border-border my-4" {...props} />,
  th: (props: any) => <th className="border border-border bg-muted p-2 text-left font-semibold" {...props} />,
  td: (props: any) => <td className="border border-border p-2" {...props} />,
}
