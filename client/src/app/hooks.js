import { useDispatch, useSelector } from 'react-redux'
import { useMemo } from 'react'

export const useAppDispatch = () => useDispatch()
export const useAppSelector = useSelector

export const useTotalItems = (items = []) =>
  useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])

