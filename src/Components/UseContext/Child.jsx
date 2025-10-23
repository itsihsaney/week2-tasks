import React, { useContext } from 'react'
import { ThemeContext } from './Parent'



function Child() {
    const data = useContext(ThemeContext)
  return (
    <div>
      <h1>
        Iam {data}
      </h1>
    </div>
  )
}

export default Child









