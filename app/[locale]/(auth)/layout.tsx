export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:flex items-center justify-center bg-primary text-primary-foreground p-10">
        <div className="max-w-md">
          <h1 className="text-4xl font-bold">Language Marketplace</h1>
          <p className="mt-4 text-lg opacity-90">
            Learn, teach and connect with people around the world.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  )
}