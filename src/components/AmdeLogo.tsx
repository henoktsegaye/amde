interface Props { size?: number }

export function AmdeLogoIcon({ size = 32 }: Props) {
  return <img width={size} height={size} src="/favicon.svg" alt="Amde logo" />
}
