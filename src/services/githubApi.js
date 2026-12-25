/**
 * GitHub REST API client (public, unauthenticated endpoints only).
 * No token is used or stored: unauthenticated requests are limited to
 * 60 per hour per IP address, and each profile lookup makes 2 requests.
 */
const BASE_URL = 'https://api.github.com'
const CACHE_TTL_MS = 5 * 60 * 1000
const cache = new Map()

export class GitHubError extends Error {
  constructor(kind, message, { status, resetAt } = {}) {
    super(message)
    this.name = 'GitHubError'
    this.kind = kind // invalid | not-found | rate-limit | network | api
    this.status = status
    this.resetAt = resetAt
  }
}

// GitHub usernames: letters, digits, single hyphens, max 39 chars, no leading/trailing hyphen.
const USERNAME_PATTERN = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i
export const isValidUsername = (value) => USERNAME_PATTERN.test(value)

function readRateLimit(response) {
  const remaining = Number(response.headers.get('x-ratelimit-remaining'))
  const limit = Number(response.headers.get('x-ratelimit-limit'))
  const reset = Number(response.headers.get('x-ratelimit-reset'))
  return {
    remaining: Number.isFinite(remaining) && response.headers.has('x-ratelimit-remaining') ? remaining : null,
    limit: Number.isFinite(limit) && response.headers.has('x-ratelimit-limit') ? limit : null,
    resetAt: Number.isFinite(reset) && reset > 0 ? reset * 1000 : null,
  }
}

async function request(path) {
  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, { headers: { Accept: 'application/vnd.github+json' } })
  } catch {
    throw new GitHubError('network', 'Could not reach GitHub. Check your internet connection and try again.')
  }
  const rate = readRateLimit(response)

  if (response.ok) {
    try {
      return { data: await response.json(), rate }
    } catch {
      throw new GitHubError('api', 'GitHub returned a response that could not be read.', { status: response.status })
    }
  }
  if (response.status === 404) {
    throw new GitHubError('not-found', 'No GitHub user with that username exists.', { status: 404 })
  }
  if (response.status === 429 || (response.status === 403 && rate.remaining === 0)) {
    throw new GitHubError('rate-limit', 'GitHub API rate limit reached.', { status: response.status, resetAt: rate.resetAt })
  }
  if (response.status === 403) {
    throw new GitHubError('rate-limit', 'GitHub refused the request, most likely because of the rate limit.', {
      status: 403,
      resetAt: rate.resetAt,
    })
  }
  throw new GitHubError('api', `GitHub responded with an error (${response.status}).`, { status: response.status })
}

const safeGithubUrl = (value) =>
  typeof value === 'string' && value.startsWith('https://github.com/') ? value : null

function normalizeProfile(raw) {
  return {
    login: raw.login,
    name: raw.name || null,
    avatarUrl: typeof raw.avatar_url === 'string' ? raw.avatar_url : null,
    htmlUrl: safeGithubUrl(raw.html_url),
    bio: raw.bio || null,
    location: raw.location || null,
    publicRepos: Number(raw.public_repos) || 0,
    followers: Number(raw.followers) || 0,
    following: Number(raw.following) || 0,
  }
}

function normalizeRepo(raw) {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description || null,
    language: raw.language || null,
    stars: Number(raw.stargazers_count) || 0,
    forks: Number(raw.forks_count) || 0,
    updatedAt: raw.pushed_at || raw.updated_at || null,
    htmlUrl: safeGithubUrl(raw.html_url),
    isFork: Boolean(raw.fork),
  }
}

/** Fetches a public profile and its 100 most recently updated public repositories. */
export async function fetchGitHubProfile(username) {
  const name = username.trim()
  if (!isValidUsername(name)) {
    throw new GitHubError('invalid', 'Enter a valid GitHub username (letters, numbers and single hyphens).')
  }
  const key = name.toLowerCase()
  const hit = cache.get(key)
  if (hit && Date.now() - hit.at < CACHE_TTL_MS) return { ...hit.result, fromCache: true }

  const [user, repos] = await Promise.all([
    request(`/users/${encodeURIComponent(name)}`),
    request(`/users/${encodeURIComponent(name)}/repos?per_page=100&sort=updated`),
  ])
  if (!Array.isArray(repos.data)) {
    throw new GitHubError('api', 'GitHub returned repositories in an unexpected format.')
  }
  const result = {
    profile: normalizeProfile(user.data),
    repos: repos.data.map(normalizeRepo),
    rate: repos.rate.remaining !== null ? repos.rate : user.rate,
    fetchedAt: new Date().toISOString(),
    fromCache: false,
  }
  cache.set(key, { at: Date.now(), result })
  return result
}
