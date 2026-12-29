import { useState } from 'react'
import { loadData, saveData } from '../data/academyData'

export function useData() {
  const [data, setDataState] = useState(loadData)

  const setData = (newData) => {
    setDataState((current) => {
      const merged = { ...current, ...newData }
      saveData(merged)
      return merged
    })
  }

  return { data, setData }
}