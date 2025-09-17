import type { JSX } from "react"
import type { DieType } from "../App"

type DieProps = {
  die: DieType
  toggleFixed: (dieId: number) => void
}

export default function Die({ die, toggleFixed }: DieProps): JSX.Element {
  return (
        <button 
          onClick={(): void => toggleFixed(die.id)} 
          className={die.isFixed ? 'fixed' : ''}
          aria-label={`die with value of ${die.value}, ${die.isFixed ? 'fixed' : 'not fixed'}`  }
          aria-pressed={die.isFixed}
        >
          { die.value }
        </button>
  )
}
