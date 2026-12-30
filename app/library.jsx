'use client'
import {useRef, useState} from 'react'

const repo = 'https://github.com/kianafirozian/awesome-agent-prompts'

function Author({item}) {
  return <div className="by">
    <b style={{background:item.color}}>{item.handle ? item.author[0] : '?'}</b>
    <div><strong>{item.author}</strong><small>{item.handle}{item.adapted && ' · Adapted'}</small></div>
  </div>
}

export default function Library({prompts}) {
  const [query, search] = useState('')
  const [author, choose] = useState('')
  const [topic, filter] = useState('')
  const [selected, select] = useState(prompts[0])
  const [copied, mark] = useState('')
  const [error, warn] = useState(false)
  const timer = useRef()
  const modal = useRef()
  const authors = ['', ...new Set(prompts.map(p=>p.author))]
  const topics = [...new Set(prompts.map(p=>p.topic))]
  const results = prompts.filter(p=>
    (!author || author===p.author) && (!topic || topic===p.topic) &&
    [p.title,p.author,p.handle,p.topic,p.text].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  )

  function open(p, failed=false) {
    select(p)
    warn(failed)
    modal.current.showModal()
  }

  async function copy(p) {
    try {
      await navigator.clipboard.writeText(p.text)
      warn(false)
      mark(p.url)
      clearTimeout(timer.current)
      timer.current=setTimeout(()=>mark(''),1800)
    } catch {
      open(p,true)
    }
  }

  function copyButton(p, label='Copy') {
    return <button className="copy" aria-live="polite" onClick={()=>copy(p)}>
      {copied===p.url?'Copied ✓':label}
    </button>
  }

  return <>
    <header><nav><strong><b>&gt;_</b> Awesome Agent Prompts</strong><a href={repo}>GitHub ↗</a></nav></header>
    <main>
      <h1>Prompt library<span>.</span></h1>
      <p>Find a task and copy the prompt into your coding agent.</p>
      <div className="tools">
        <input type="search" aria-label="Search prompts" placeholder="Search prompts, authors, or keywords…" value={query} onChange={e=>search(e.target.value)}/>
        <select aria-label="Filter by topic" value={topic} onChange={e=>filter(e.target.value)}>
          <option value="">All topics</option>
          {topics.map(t=><option key={t}>{t}</option>)}
        </select>
      </div>
      <div id="authors" role="group" aria-label="Filter by author">
        {authors.map(a=><button key={a} aria-pressed={a===author} onClick={()=>choose(a)}>
          {a||'All authors'} · {prompts.filter(p=>!a||p.author===a).length}
        </button>)}
      </div>
      <div id="count" role="status">{results.length} {results.length===1?'prompt':'prompts'}</div>
      {!results.length && <button onClick={()=>{choose('');filter('');search('')}}>Clear all filters</button>}
      <section>
        {results.map(p=><article key={p.url}>
          <Author item={p}/>
          <h2><button onClick={()=>open(p)}>{p.title}</button></h2>
          <p>{p.text}</p>
          <footer><small>{p.topic}</small>{copyButton(p)}</footer>
        </article>)}
      </section>
      <dialog ref={modal} aria-labelledby="title" onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
        <button aria-label="Close" className="close" onClick={()=>modal.current.close()}>×</button>
        <Author item={selected}/>
        <h2 id="title">{selected.title}</h2>
        {error && <div role="alert">Clipboard unavailable. Select and copy the text below.</div>}
        <pre tabIndex={0} key={selected.url}>{selected.text}</pre>
        <footer><a href={repo+'/blob/main/'+selected.url}>View file ↗</a>{copyButton(selected,'Copy prompt')}</footer>
      </dialog>
    </main>
  </>
}
