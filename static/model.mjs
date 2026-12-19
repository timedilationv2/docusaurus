const notice = 'Last ferry to Westport leaves at 9:00 pm.'
export const initial = Object.freeze({draft:notice, live:notice, revision:1})
export function publish(state) {
  const live = state.draft.trim()
  if (!live || live === state.live) return state
  return {...state, live, revision:state.revision+1}
}