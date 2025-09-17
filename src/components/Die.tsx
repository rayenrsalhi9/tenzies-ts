import type { JSX } from "react"
import type { Die } from "../App"

type DieProps = {
  die: Die
  setDice: (callback: (prevDice: Die[]) => Die[]) => void
}

export default function Die({ die, setDice }: DieProps): JSX.Element {

  function toggleFixed(dieId: number) {

    setDice(prevDice => prevDice.map(die => (
      die.id === dieId ? {...die, isFixed: !die.isFixed} : die
    )))
    
  }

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
