import { useCallback, useRef, useState } from 'react'
import { fetchGitHubProfile } from '../services/githubApi.js'

/** Loading / success / error state for one GitHub profile lookup. */
export function useGithubUser() {
  const [state, setState] = useState({ status: 'idle', data: null, error: null })
  const latest = useRef(0)

  const search = useCallback(async (username) => {
    const id = ++latest.current
    setState({ status: 'loading', data: null, error: null })
    try {
      const data = await fetchGitHubProfile(username)
      if (id === latest.current) setState({ status: 'success', data, error: null })
    } catch (error) {
      if (id === latest.current) setState({ status: 'error', data: null, error })
    }
  }, [])

  return { ...state, search }
}
