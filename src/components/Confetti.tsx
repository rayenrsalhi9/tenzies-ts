import ReactConfetti from "react-confetti"

export default function Confetti({isGameWon}) {
  if (!isGameWon) return null
  return <ReactConfetti />
}
