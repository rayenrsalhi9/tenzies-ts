import type { JSX, Ref } from "react"

type RollButtonProps = {
  btnRef: Ref<HTMLButtonElement> | null
  isGameWon: boolean
  handleButtonClick: () => void
}

export default function RollButton(
  { btnRef, isGameWon, handleButtonClick }: RollButtonProps
): JSX.Element {
  return (
    <button className="roll-btn" onClick={handleButtonClick} ref={btnRef}>
        { isGameWon ? 'New Game' : 'Roll'}
    </button>
  )
}
