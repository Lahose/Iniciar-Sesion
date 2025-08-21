import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 flex flex-col items-center justify-center p-4">
      <div className="w-full text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Sistema de Prácticas Profesionales</h1>
      </div>

      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  )
}
