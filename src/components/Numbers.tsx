import Die from "./Die"
import type { JSX } from "react"
import type { DieType } from "../App"

type NumbersProps = {
  dice: DieType[]
  toggleFixed: (dieId: number) => void
}

export default function Numbers({dice, toggleFixed}: NumbersProps): JSX.Element {
  return (
    <section className="numbers-grid">
        {dice.map(die => <Die key={die.id} die={die} toggleFixed={toggleFixed} />)}
    </section>
  )
}
