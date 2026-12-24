import { readFileSync } from 'node:fs'

const MAINTAINER = 'kevinccbsg'
const LABELS: Record<string, string> = { code: 'Code', doc: 'Docs', example: 'Examples' }

interface AllContributorsEntry {
  login: string
  name: string
  avatar_url: string
  contributions: string[]
}

export interface Contributor {
  login: string
  name: string
  avatar: string
  work: string
}

declare const data: Contributor[]
export { data }

// The all-contributors bot keeps this file up to date, so the page never needs a manual edit.
export default {
  watch: ['../../../.all-contributorsrc'],
  load([file]: string[]): Contributor[] {
    const { contributors } = JSON.parse(readFileSync(file, 'utf8')) as { contributors: AllContributorsEntry[] }
    return contributors
      .filter(({ login }) => login !== MAINTAINER)
      .map(({ login, name, avatar_url, contributions }) => ({
        login,
        name,
        avatar: `${avatar_url}&s=80`,
        work: contributions.map((type) => LABELS[type] ?? type).join(', '),
      }))
  },
}
