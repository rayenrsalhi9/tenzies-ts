export default function AriaContent({isGameWon}) {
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
