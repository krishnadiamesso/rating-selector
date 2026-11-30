import './App.css'
import {useState} from "react";

interface RatingButtonProps {
  rating: number,
  isHighlighted: boolean
  selectRating: (rating: number) => void
}

function RatingButton({rating, isHighlighted, selectRating}: RatingButtonProps) {
  return (
      <button
          type="button"
          onClick={() => selectRating(rating)}
          aria-label={`Rate ${rating} out of 5`}
          className={`flex h-12 w-12 items-center justify-center rounded-xl
        text-lg font-semibold transition duration-200
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-amber-500 focus-visible:ring-offset-2
        active:scale-95 ${
              isHighlighted
                  ? 'bg-amber-400 text-slate-900 shadow-sm hover:bg-amber-500'
                  : 'bg-slate-100 text-slate-500 hover:bg-amber-100 hover:text-amber-700'
          }`}
      >
        {rating}
      </button>
  )
}

function App() {
  const [rating, setRating] = useState<number>(0)

  function handleSelect(rating: number) {
    setRating(rating)
  }

  function handleReset() {
    setRating(0)
  }

  return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
        <section className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            How did we do?
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Select a rating from 1 to 5.
          </p>

          <div
              role="group"
              aria-label="Choose a rating"
              className="mt-8 flex justify-center gap-2"
          >
            {[1, 2, 3, 4, 5].map((numberCount) => (
                <RatingButton
                    key={numberCount}
                    rating={numberCount}
                    isHighlighted={numberCount <= rating}
                    selectRating={handleSelect}
                />
            ))}
          </div>

          <p
              aria-live="polite"
              className="mt-6 text-sm font-medium text-slate-600"
          >
            {rating === 0
                ? 'No rating selected'
                : `The current rating is: ${rating}/5`}
          </p>

          <button
              type="button"
              onClick={handleReset}
              disabled={rating === 0}
              className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3
            text-sm font-semibold text-white transition
            hover:bg-slate-700
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-slate-500 focus-visible:ring-offset-2
            disabled:cursor-not-allowed disabled:bg-slate-100
            disabled:text-slate-400"
          >
            Reset Ratings
          </button>
        </section>
      </main>
  )
}

export default App
