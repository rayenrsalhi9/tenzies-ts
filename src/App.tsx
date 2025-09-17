import { useState, useEffect, useRef } from 'react'
import Header from "./components/Header"
import Numbers from './components/Numbers'
import RollButton from "./components/RollButton"
import Confetti from './components/Confetti'
import AriaContent from './components/AriaContent'

export type Die = {
  id: number
  value: number
  isFixed: boolean
}

export default function App() {

  const [dice, setDice] = useState<Die[]>(() => generateAllNewDice())
  const btnRef = useRef<HTMLDivElement>(null!)

  function generateAllNewDice(): Die[] {

    const diceArr: Die[] = []

    for (let i = 0; i < 10; i++) {
      diceArr[i] = {
        id: i + 1,
        value: Math.floor(Math.random() * 6) + 1,
        isFixed: false
      }
    }

    return diceArr

  }

  const isGameWon: boolean = dice.every(
    (die: Die): boolean => die.isFixed && die.value === dice[0].value
  )

  useEffect(() => {
    if(isGameWon) btnRef.current.focus()
  }, [isGameWon])
    
  return (
    <div className="container">  
        <Header />
        <Numbers dice={dice} setDice={setDice} />
        
        <RollButton 
          action={generateAllNewDice} 
          setDice={setDice} 
          isGameWon={isGameWon} 
          ref={btnRef}
        />
        
        <Confetti isGameWon={isGameWon} />
        <AriaContent isGameWon={isGameWon} />
    </div>
  )
}