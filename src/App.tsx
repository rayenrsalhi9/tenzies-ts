import { useState, useEffect, useRef } from 'react'
import Header from "./components/Header"
import Numbers from './components/Numbers'
import RollButton from "./components/RollButton"
import Confetti from './components/Confetti'
import AriaContent from './components/AriaContent'

export type DieType = {
  id: number
  value: number
  isFixed: boolean
}

export default function App() {

  const [dice, setDice] = useState<DieType[]>(() => generateAllNewDice())
  const btnRef = useRef<HTMLButtonElement>(null)

  function generateAllNewDice(): DieType[] {

    const diceArr: DieType[] = []

    for (let i = 0; i < 10; i++) {
      diceArr[i] = {
        id: i + 1,
        value: Math.floor(Math.random() * 6) + 1,
        isFixed: false
      }
    }

    return diceArr

  }

  function toggleFixed(dieId: number): void {

    setDice(prevDice => prevDice.map(die => (
      die.id === dieId ? {...die, isFixed: !die.isFixed} : die
    )))
    
  }

  function handleButtonClick() {
    const newDice = generateAllNewDice()
    if (isGameWon) {
      setDice(generateAllNewDice)
    } else {
      setDice(prev => prev.map((el, index) => el.isFixed ? el : newDice[index]))
    }
  }

  const isGameWon: boolean = dice.every(
    (die: DieType): boolean => die.isFixed && die.value === dice[0].value
  )

  useEffect(() => {
    if(isGameWon && btnRef.current) btnRef.current.focus()
  }, [isGameWon])
    
  return (
    <div className="container">  
        <Header />
        <Numbers dice={dice} toggleFixed={toggleFixed} />
        
        <RollButton 
          handleButtonClick={handleButtonClick} 
          isGameWon={isGameWon} 
          btnRef={btnRef}
        />
        
        <Confetti isGameWon={isGameWon} />
        <AriaContent isGameWon={isGameWon} />
    </div>
  )
}