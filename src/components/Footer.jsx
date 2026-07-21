export default function Footer() {
    return (
      <footer className="w-full max-w-4xl mx-auto px-4 pt-12 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 font-mono text-[10px] text-zinc-600 tracking-wider">
        <div>
          <p>© 2026 KOUGUI. All rights reserved.</p>
        </div>
        <div>
          <p>
            {"Developed by "}
            <a 
              href="https://www.abnersimao.com.br/" 
              target="_blank" 
              rel="noreferrer"
              className="text-zinc-500 hover:text-orange-500 transition-colors underline underline-offset-4"
            >
              Abner Simão
            </a>
          </p>
        </div>
      </footer>
    );
  }