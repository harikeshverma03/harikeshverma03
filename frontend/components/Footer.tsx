export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 py-8 text-sm text-slate-500">
      <div className="container-page flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>© {new Date().getFullYear()} Harikesh Verma</p>
        <div className="flex gap-5">
          <a className="hover:text-white" href="https://github.com/harikeshverma03/" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="hover:text-white" href="https://www.linkedin.com/in/harikeshverma03/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="hover:text-white" href="https://scholar.google.com/citations?user=O2O9ogUAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Scholar</a>
        </div>
      </div>
    </footer>
  );
}
