import { AugmentedRealityProvider } from "@/contexts/AgumentedRealityContext";
import { AugmentedRealityScreen } from "@/screens/AugmentedRealityScreen";

export default function AugmentedReality() {
  return (
    <AugmentedRealityProvider>
      <AugmentedRealityScreen />
    </AugmentedRealityProvider>
  )
}
