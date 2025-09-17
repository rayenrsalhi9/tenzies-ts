import ReactConfetti from "react-confetti"
import type { JSX } from "react"

type ConfettiProps = {
  isGameWon: boolean
}

export default function Confetti({isGameWon}: ConfettiProps): JSX.Element | null {
  if (!isGameWon) return null
  return <ReactConfetti />
}
