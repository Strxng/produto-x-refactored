import { useCallback, useState } from "react"

export const useModalState = () => {
  const [visible, setVisible] = useState<boolean>(false)

  const open = useCallback(() => {
    setVisible(true)
  }, [])

  const close = useCallback(() => {
    setVisible(false)
  }, [])

  return { visible, open, close }
}