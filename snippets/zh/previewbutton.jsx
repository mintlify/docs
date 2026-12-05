export const PreviewButton = ({ children, href }) => {
    return (
      <a href={href} className="inline-block mt-4 text-sm font-medium text-white dark:!text-zinc-950 bg-zinc-900 hover:bg-zinc-700 dark:bg-zinc-100 hover:dark:bg-zinc-300 rounded-full px-3.5 py-1.5 not-prose">
        {children}
      </a>
    )
  }