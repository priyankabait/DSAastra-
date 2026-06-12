import { SortingViz } from './SortingViz'

export function MergeSortViz({ state }: { state: Record<string, unknown> }) {
  const left = state.left as number[] | undefined
  const right = state.right as number[] | undefined
  const merge = state.merge as number[] | undefined
  const phase = state.phase as string | undefined

  if (phase === 'divide' && (left || right)) {
    return (
      <div className="flex gap-8 items-end justify-center h-48">
        {left && (
          <div>
            <p className="text-xs text-[#8B879B] mb-2 text-center">Left</p>
            <div className="flex gap-1 items-end">
              {left.map((v, i) => (
                <div key={i} className="w-8 bg-[#7C3AED]/60 rounded-t" style={{ height: v / 2 }} />
              ))}
            </div>
          </div>
        )}
        {right && (
          <div>
            <p className="text-xs text-[#8B879B] mb-2 text-center">Right</p>
            <div className="flex gap-1 items-end">
              {right.map((v, i) => (
                <div key={i} className="w-8 bg-[#EC4899]/60 rounded-t" style={{ height: v / 2 }} />
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (merge) {
    return (
      <div className="text-center">
        <p className="text-xs text-[#A78BFA] mb-3">Merging → [{merge.join(', ')}]</p>
        <SortingViz state={{ ...state, array: state.array ?? merge }} />
      </div>
    )
  }

  return <SortingViz state={state} />
}
