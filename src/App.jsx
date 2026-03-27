import React, { lazy, Suspense} from 'react'
const Coins = lazy(() => import('./Coins'))
// import Coins from './Coins'

const App = () => {
  return (
    <>
      <h1>Coins</h1>
      <Suspense fallback={<h1>Loading...</h1>}>
      <Coins/>
      </Suspense>
    </>
  )
}

export default App