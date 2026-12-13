import { useEffect, useState } from 'react'
import { getRepos } from '../services/api'

export function useRepos(usuario) {
  const [state, setState] = useState({ repos: [], loading: true, error: null })

  useEffect(() => {
    const controller = new AbortController()
    setState({ repos: [], loading: true, error: null })
    getRepos(usuario, controller.signal)
      .then((repos) => setState({ repos, loading: false, error: null }))
      .catch((e) => {
        if (e.name !== 'AbortError') setState({ repos: [], loading: false, error: e.message })
      })
    return () => controller.abort()
  }, [usuario])

  return state
}
