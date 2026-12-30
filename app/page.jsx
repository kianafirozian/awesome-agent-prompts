import {readFileSync} from 'node:fs'
import Library from './library'

const authors = {
  Theo: ['Theo', '@theo', '#dfdafe'],
  Lauren: ['Lauren', '@poteto', '#ffdcbf'],
  Marko: ['Marko Marinovic', '@markomarinovic', '#c9ebfc'],
  Standalone: ['Uncredited', '', '#e5e9e3']
}

export default function Page() {
  const prompts = []
  let topic
  for (const line of readFileSync('README.md', 'utf8').split('\n')) {
    if (line.startsWith('### ')) topic = line.slice(4)
    const match = line.match(/^- \[(.+?)\]\((.+?\.txt)\) · (\w+)/)
    if (!match) continue
    const [, title, url, key] = match
    const [author, handle, color] = authors[key]
    const text = readFileSync(decodeURIComponent(url), 'utf8').trimEnd()
    prompts.push({title,url,topic,author,handle,color,text,adapted:key === 'Marko'})
  }
  return <Library prompts={prompts}/>
}
