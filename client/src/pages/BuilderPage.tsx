import { useState } from 'react'
import { Sparkles, Github, Download, Code2, Eye, FolderTree, ShieldCheck, ArrowRight } from 'lucide-react'

const starterFiles = [
  { name: 'README.md', detail: 'Project overview and setup instructions' },
  { name: 'src/App.tsx', detail: 'Main application entry component' },
  { name: 'src/styles.css', detail: 'Responsive design system' },
  { name: 'package.json', detail: 'Dependencies and scripts' },
  { name: '.env.example', detail: 'Safe environment variable template' },
]

export default function BuilderPage() {
  const [prompt, setPrompt] = useState('')
  const [framework, setFramework] = useState('React + Vite')
  const [target, setTarget] = useState('Web app / PWA')
  const [notice, setNotice] = useState('')
  const [tab, setTab] = useState('Files')

  function createPromptPlan() {
    if (!prompt.trim()) { setNotice('প্রথমে আপনার অ্যাপের বর্ণনা লিখুন।'); return }
    setNotice('Builder workspace প্রস্তুত। AI generation endpoint ও project sandbox সংযুক্ত হলে এই prompt থেকে বাস্তব ফাইল তৈরি হবে।')
  }

  function downloadPlan() {
    const content = `# Project generation brief\n\nFramework: ${framework}\nTarget: ${target}\n\n## User request\n${prompt || 'Describe your app here.'}\n\n## Required outputs\n- Complete source project\n- README and setup instructions\n- .env.example (never include real secrets)\n- Build/test scripts\n- ZIP export\n- GitHub push after explicit authorization\n`
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'project-generation-brief.md'; a.click()
    URL.revokeObjectURL(url)
    setNotice('Generation brief ডাউনলোড হয়েছে। এটি এখনো সম্পূর্ণ generated app ZIP নয়।')
  }

  return <main className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-8">
    <section className="rounded-3xl border bg-gradient-to-br from-background via-background to-muted p-6 md:p-10">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm text-muted-foreground"><Sparkles size={16}/> AI App Builder · Preview</div>
      <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Build apps from a prompt.</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Describe your website or app. Plan a code workspace, preview, export and GitHub workflow from one place.</p>
    </section>
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,.8fr)]">
      <section className="rounded-2xl border p-5 md:p-6">
        <div className="mb-4 flex items-center gap-2 font-medium"><Sparkles size={18}/> Create a project</div>
        <label className="mb-2 block text-sm font-medium">What should the AI build?</label>
        <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} rows={7} placeholder="Example: Build a blood donation PWA with Firebase authentication, request feed, donor filters and push notifications..." className="w-full resize-y rounded-xl border bg-background p-4 outline-none focus:ring-2 focus:ring-ring"/>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Framework<select value={framework} onChange={e=>setFramework(e.target.value)} className="mt-2 block w-full rounded-lg border bg-background p-3"><option>React + Vite</option><option>Next.js</option><option>HTML / CSS / JavaScript</option><option>React Native / Expo</option><option>Android (Kotlin)</option></select></label>
          <label className="text-sm">Target platform<select value={target} onChange={e=>setTarget(e.target.value)} className="mt-2 block w-full rounded-lg border bg-background p-3"><option>Web app / PWA</option><option>Android app</option><option>iOS app</option><option>Web + mobile</option></select></label>
        </div>
        <div className="mt-5 flex flex-wrap gap-3"><button onClick={createPromptPlan} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-primary-foreground"><Sparkles size={16}/> Start building <ArrowRight size={16}/></button><button onClick={downloadPlan} className="inline-flex items-center gap-2 rounded-xl border px-5 py-3"><Download size={16}/> Export brief</button></div>
        {notice && <p role="status" className="mt-4 rounded-xl bg-muted p-3 text-sm">{notice}</p>}
      </section>
      <section className="rounded-2xl border p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between"><span className="font-medium">Workspace preview</span><span className="rounded-full bg-muted px-3 py-1 text-xs">Starter shell</span></div>
        <div className="mb-4 flex gap-2">{['Files','Preview'].map(x=><button key={x} onClick={()=>setTab(x)} className={`rounded-lg px-3 py-2 text-sm ${tab===x?'bg-primary text-primary-foreground':'border'}`}>{x==='Files'?<FolderTree className="mr-1 inline" size={15}/>:<Eye className="mr-1 inline" size={15}/>} {x}</button>)}</div>
        {tab==='Files'?<div className="space-y-2">{starterFiles.map(f=><div key={f.name} className="flex items-start gap-3 rounded-xl border p-3"><Code2 size={17} className="mt-1 text-muted-foreground"/><div><div className="font-mono text-sm">{f.name}</div><div className="text-xs text-muted-foreground">{f.detail}</div></div></div>)}</div>:<div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center"><Eye size={28} className="mb-3 text-muted-foreground"/><strong>Live preview will appear here</strong><p className="mt-2 text-sm text-muted-foreground">Requires generated project files and isolated preview runner.</p></div>}
        <div className="mt-4 grid grid-cols-2 gap-3"><button onClick={()=>setNotice('GitHub integration pending: OAuth app, server-side token vault and push API must be configured.')} className="inline-flex items-center justify-center gap-2 rounded-xl border p-3 text-sm"><Github size={17}/> Push to GitHub</button><button onClick={()=>setNotice('ZIP export for generated workspace requires project artifact service; brief export is available above.')} className="inline-flex items-center justify-center gap-2 rounded-xl border p-3 text-sm"><Download size={17}/> Download ZIP</button></div>
      </section>
    </div>
    <section className="grid gap-4 md:grid-cols-3">{[['AI generation','Connect a model orchestration endpoint to create/edit multi-file projects.'],['Safe preview','Run generated code in a locked-down container; do not execute it in the API server.'],['GitHub & ZIP','Use GitHub OAuth and a server-side artifact packager; never expose access tokens.']].map(([title,desc])=><article key={title} className="rounded-2xl border p-5"><ShieldCheck size={20} className="mb-3 text-muted-foreground"/><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm text-muted-foreground">{desc}</p></article>)}</section>
  </main>
}
