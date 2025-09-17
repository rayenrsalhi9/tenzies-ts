import Die from "./Die"

export default function Numbers({dice, setDice}) {
  return (
    <section className="numbers-grid">
        {dice.map(die => <Die key={die.id} die={die} setDice={setDice} />)}
    </section>
  )
}
