import type { JSX } from "react"

type AriaContentProps = {
  isGameWon: boolean
}

export default function AriaContent({isGameWon}: AriaContentProps): JSX.Element | null {
  return (
    <div aria-live='polite' className='sr-only'>
        {
            isGameWon ? 
            <p>Congratulations! You won! Press "New Game" to start again.</p> :
            null
        }
    </div>
  )
}
