"use client";
import { useRef, useState, useEffect } from "react";

import {
  Bookmark,
  Search,
  Copy,
  Check,
  ArrowUpRight,
  Terminal,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { TerminalArt, Avatar } from "./art";

const repo = "https://github.com/kianafirozian/awesome-agent-prompts";

function Author({ item }) {
  return (
    <div className="by">
      <Avatar item={item} />
      <div>
        <strong>{item.author}</strong>
        <small>
          {item.handle}
          {item.adapted && " · Adapted"}
        </small>
      </div>
    </div>
  );
}

export default function Library({ prompts, collections }) {
  const [query, search] = useState("");
  const [author, choose] = useState("");
  const [topic, filter] = useState("");
  const [selected, select] = useState(prompts[0]);
  const [copied, mark] = useState("");
  const [error, warn] = useState(false);
  const timer = useRef();
  const modal = useRef();
  const [saved, setSaved] = useState([]);
  const [onlySaved, setOnlySaved] = useState(false);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem("saved-prompts") || "[]");
      if (Array.isArray(list)) setSaved(list);
    } catch {
      setTemporary(true);
    }
    return () => clearTimeout(timer.current);
  }, []);
  function toggle(url) {
    const next = saved.includes(url)
      ? saved.filter((x) => x !== url)
      : [...saved, url];
    setSaved(next);
    try {
      localStorage.setItem("saved-prompts", JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  const authors = ["", ...new Set(prompts.map((p) => p.author))];
  const topics = [...new Set(prompts.map((p) => p.topic))];
  const collection = collections[topic];
  const candidates = collection
    ? collection.map((url) => prompts.find((p) => p.url === url))
    : prompts;
  const results = candidates.filter(
    (p) =>
      (!onlySaved || saved.includes(p.url)) &&
      (!author || author === p.author) &&
      (!topic || collection || topic === p.topic) &&
      [p.title, p.author, p.handle, p.topic, p.text]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  function open(p, failed = false) {
    select(p);
    warn(failed);
    modal.current.showModal();
  }

  async function copy(p) {
    try {
      await navigator.clipboard.writeText(p.text);
      warn(false);
      mark(p.url);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => mark(""), 1800);
    } catch {
      open(p, true);
    }
  }

  function copyButton(p, label = "Copy") {
    return (
      <button className="copy" aria-live="polite" onClick={() => copy(p)}>
        {copied === p.url ? (
          <>
            <Check /> Copied
          </>
        ) : (
          <>
            <Copy /> {label}
          </>
        )}
      </button>
    );
  }

  return (
    <>
      <header>
        <nav>
          <strong>
            <Terminal /> Awesome Agent Prompts
          </strong>
          <button
            aria-pressed={onlySaved}
            onClick={() => setOnlySaved(!onlySaved)}
          >
            <Bookmark /> Saved ({saved.length})
          </button>
          <a href={repo}>
            GitHub <ArrowUpRight />
          </a>
        </nav>
      </header>
      <main>
        <div className="hero">
          <div>
            <small>CODING AGENTS / {prompts.length} PROMPTS</small>
            <h1>
              Prompt library<span>_</span>
            </h1>
            <p>Find a task and copy the prompt into your coding agent.</p>
          </div>
          <TerminalArt />
        </div>
        {temporary && <p>Bookmarks are available for this session only.</p>}
        <div className="tools">
          <label>
            <Search />
            <input
              type="search"
              aria-label="Search prompts"
              placeholder="Search prompts, authors, or keywords…"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <label>
            <SlidersHorizontal />
            <select
              aria-label="Filter by topic or collection"
              value={topic}
              onChange={(e) => filter(e.target.value)}
            >
              <option value="">All topics</option>
              <optgroup label="Topics">
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </optgroup>
              <optgroup label="Collections">
                {Object.keys(collections).map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </optgroup>
            </select>
          </label>
        </div>
        <div id="authors" role="group" aria-label="Filter by author">
          {authors.map((a) => (
            <button
              key={a}
              aria-pressed={a === author}
              onClick={() => choose(a)}
            >
              {a && <Avatar item={prompts.find((p) => p.author === a)} />}
              {a || "All authors"}
            </button>
          ))}
        </div>
        <div id="count" role="status">
          {onlySaved ? "Saved" : "Browse"} / {results.length}{" "}
          {results.length === 1 ? "prompt" : "prompts"}
        </div>
        {!results.length && (
          <button
            onClick={() => {
              choose("");
              filter("");
              search("");
              setOnlySaved(false);
            }}
          >
            Clear all filters
          </button>
        )}
        <section>
          {results.map((p) => (
            <article key={p.url}>
              <div className="top">
                <Author item={p} />
                <button
                  className="save"
                  aria-label={"Bookmark " + p.title}
                  aria-pressed={saved.includes(p.url)}
                  onClick={() => toggle(p.url)}
                >
                  <Bookmark />
                </button>
              </div>
              <h2>
                <button onClick={() => open(p)}>{p.title}</button>
              </h2>
              <p>
                {p.adapted ? p.text.split("\n\n").slice(1).join(" ") : p.text}
              </p>
              <footer>
                <small>{p.topic}</small>
                {copyButton(p)}
              </footer>
            </article>
          ))}
        </section>
        <dialog
          ref={modal}
          aria-labelledby="title"
          onClick={(e) => {
            if (e.target === modal.current) modal.current.close();
          }}
        >
          <button
            aria-label="Close"
            className="close"
            onClick={() => modal.current.close()}
          >
            <X />
          </button>
          <Author item={selected} />
          <h2 id="title">{selected.title}</h2>
          {error && (
            <div role="alert">
              Clipboard unavailable. Select and copy the text below.
            </div>
          )}
          <pre tabIndex={0} key={selected.url}>
            {selected.text}
          </pre>
          <footer>
            <a href={repo + "/blob/main/" + selected.url}>View file ↗</a>
            {copyButton(selected, "Copy prompt")}
          </footer>
        </dialog>
      </main>
    </>
  );
}
