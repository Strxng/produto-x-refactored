import { useState } from "react"
import { Redirect } from "expo-router"
import { useCameraPermission } from "react-native-vision-camera"
import { DeniedPermissionView } from "./components/DeniedPermissionView"
import { WithoutPermissionView } from "./components/WithoutPermissionView"

export const OnboardingScreen = () => {
  const [denied, setDenied] = useState<boolean>(false)

  const { hasPermission, requestPermission } = useCameraPermission()

  if (denied) {
    return <DeniedPermissionView />
  }

  if (!hasPermission) {
    return (
      <WithoutPermissionView
        onPressPermissionButton={() => {
          requestPermission()
            .then((allowed) => setDenied(!allowed))
            .catch((err) => console.log(err))
        }}
      />
    )
  }

  return <Redirect href={"/qrcode"} />
}