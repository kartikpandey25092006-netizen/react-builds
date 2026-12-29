import fallbackImage from '../assets/hero.png'
import useTheme from '../Context/theme'

function Themebutton() {
  const { themeMode, lightTheme, darkTheme } = useTheme()
  const isDark = themeMode === 'dark'

  const onChangeBtn = (event) => {
    if (event.currentTarget.checked) {
      darkTheme()
    } else {
      lightTheme()
    }
  }

  return (
    <div className="min-h-screen w-full bg-white px-4 py-10 text-gray-900">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <div className={isDark ? 'dark w-full' : 'w-full'}>
          <article className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-2xl transition-colors dark:border-gray-700 dark:bg-gray-900">
          <label
            className="mb-4 inline-flex cursor-pointer items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800"
          >
            <input
              type="checkbox"
              checked={isDark}
              onChange={onChangeBtn}
              className="peer sr-only"
              aria-label="Toggle theme"
            />
            <span className="relative h-7 w-12 rounded-full bg-blue-600 transition-colors after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-gray-700 peer-checked:after:translate-x-5 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300"></span>
            <span className="text-base font-medium text-gray-900 dark:text-white">
              Toggle Theme
            </span>
          </label>

          <img
            src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=85"
            alt="Smart watch"
            className="h-64 w-full rounded-lg object-cover"
            onError={(event) => {
              event.currentTarget.src = fallbackImage
            }}
          />

          <div className="px-1 pb-1 pt-5">
            <h2 className="text-center text-2xl font-bold leading-tight text-gray-900 dark:text-white">
              Apple Watch Series 7 GPS Aluminium Case
            </h2>

            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-lg tracking-wide text-yellow-400">
                ★★★★☆
              </span>
              <span className="rounded-md bg-gray-100 px-2 py-1 text-sm font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                4.0
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                $599
              </p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                Add to cart
              </button>
            </div>
          </div>
          </article>
        </div>
      </div>
    </div>
  )
}

export default Themebutton