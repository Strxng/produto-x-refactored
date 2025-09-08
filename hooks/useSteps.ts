import { useCallback, useState } from "react"

export const useSteps = () => {
  const [step, setStep] = useState<number>(1)

  const reset = useCallback(() => {
    setStep(1)
  }, [])

  const nextStep = useCallback(() => {
    setStep((current) => current + 1)
  }, [])

  const previousStep = useCallback(() => {
    setStep((current) => current - 1)
  }, [])

  return { step, nextStep, previousStep, reset }
}