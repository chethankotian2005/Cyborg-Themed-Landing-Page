"use client";

export function TerminalEmulator() {
  return (
    <div className="z-10 flex flex-col items-center w-full relative">
      <div className="neural-ring-container mb-xl">
        <div className="neural-ring outer">
          <div className="neural-ring outer-horizontal"></div>
        </div>
        <div className="neural-ring middle"></div>
        <div className="neural-ring inner"></div>
        <div className="font-display-lg text-headline-md text-primary-fixed-dim text-center drop-shadow-[0_0_10px_rgba(0,220,229,0.8)] blinking-cursor">
          CORTEX<br/>ONLINE
        </div>
      </div>
      <div className="glass-panel w-full max-w-2xl p-md font-data-label text-data-label text-secondary-fixed border-t-2 border-t-primary-fixed-dim relative z-10">
        <div className="flex border-b border-outline-variant/30 pb-xs mb-sm text-outline-variant text-xs">
          <span>&gt; TERMINAL_EMULATOR v7.0.1</span>
          <span className="ml-auto">AUTH: ROOT</span>
        </div>
        <div className="space-y-xs opacity-80 terminal-text-container font-data-value">
          <p className="terminal-line terminal-line-1">&gt; Executing boot sequence...</p>
          <p className="terminal-line terminal-line-2">&gt; Mounting bio-drives: OK</p>
          <p className="terminal-line terminal-line-3">&gt; Establishing neural handshake: OK</p>
          <p className="terminal-line terminal-line-4 text-[#39FF14]">&gt; SYSTEM READY. AWAITING COMMAND.</p>
        </div>
      </div>
    </div>
  );
}
