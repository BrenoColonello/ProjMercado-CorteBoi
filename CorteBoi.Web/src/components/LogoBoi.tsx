interface LogoBoiProps { size?: number }

export function LogoBoi({ size = 32 }: LogoBoiProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="8" fill="#DC2626" />
      <path d="M13 35C13 29 18 25 24 25H41C45 25 49 28 50 32C51 37 48 41 44 42H27L23 45H17L20 42C16 41 13 39 13 35Z" fill="white" />
      <path d="M22 24C20 18 23 15 27 15C26 19 26 22 29 24" fill="white" />
      <path d="M42 24C44 18 41 15 37 15C38 19 38 22 35 24" fill="white" />
    </svg>
  )
}

