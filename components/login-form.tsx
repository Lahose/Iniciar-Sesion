"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Eye, EyeOff, Phone, Mail, Lock, FileText, AlertTriangle } from "lucide-react"
import { TwoFactorVerification } from "./two-factor-verification"

interface LoginFormData {
  telefonoUsuario: string
  correoUsuario: string
  contraseña: string
}

export function LoginForm() {
  const [formData, setFormData] = useState<LoginFormData>({
    telefonoUsuario: "",
    correoUsuario: "",
    contraseña: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showTwoFactor, setShowTwoFactor] = useState(false)

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (error) setError("") // Clear error when user starts typing
  }

  const validateForm = (): boolean => {
    if (!formData.telefonoUsuario.trim()) {
      setError("El teléfono es requerido")
      return false
    }
    if (!formData.correoUsuario.trim()) {
      setError("El correo usuario es requerido")
      return false
    }
    if (!formData.contraseña.trim()) {
      setError("La contraseña es requerida")
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.correoUsuario)) {
      setError("El formato del correo no es válido")
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)
    setError("")

    try {
      // Simulate API call to security system
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Specific test cases for different scenarios
      if (formData.correoUsuario === "test@test.com") {
        // CA°2: Usuario no encontrado
        setError("Intente nuevamente.")
      } else if (formData.correoUsuario === "error@conexion.com") {
        // CA°3: Error de conexión
        setError("No se ha podido establecer conexión con el servidor. Espere e intente nuevamente")
      } else {
        // Simulate random errors for other cases
        const random = Math.random()

        if (random < 0.2) {
          // CA°1: Error en consistencia de datos
          setError("Los datos ingresados son incorrectos. Intente nuevamente")
        } else {
          // Success - proceed to two-factor authentication
          setShowTwoFactor(true)
        }
      }
    } catch (error) {
      setError("Ha ocurrido un error inesperado. Intente nuevamente")
    } finally {
      setIsLoading(false)
    }
  }

  if (showTwoFactor) {
    return (
      <TwoFactorVerification
        phoneNumber={formData.telefonoUsuario}
        onBack={() => setShowTwoFactor(false)}
        onSuccess={() => {
          // Handle successful login
          console.log("Login successful!")
        }}
      />
    )
  }

  return (
    <Card className="w-full bg-white shadow-lg border-0">
      <CardHeader className="text-center pb-6">
        <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Iniciar Sesión</h2>
        <p className="text-gray-600 text-sm">Ingrese sus credenciales para acceder</p>
      </CardHeader>
      <CardContent className="px-8 pb-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="telefono" className="text-sm font-medium text-gray-700">
              Teléfono del Usuario <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="telefono"
                type="tel"
                placeholder="Ej: +54 9 11 1234-5678"
                value={formData.telefonoUsuario}
                onChange={(e) => handleInputChange("telefonoUsuario", e.target.value)}
                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="correo" className="text-sm font-medium text-gray-700">
              Correo Usuario <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="correo"
                type="email"
                placeholder="Ingresa tu correo electrónico"
                value={formData.correoUsuario}
                onChange={(e) => handleInputChange("correoUsuario", e.target.value)}
                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contraseña" className="text-sm font-medium text-gray-700">
              Contraseña <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="contraseña"
                type={showPassword ? "text" : "password"}
                placeholder="Ingresa tu contraseña"
                value={formData.contraseña}
                onChange={(e) => handleInputChange("contraseña", e.target.value)}
                className="pl-10 pr-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800 text-sm font-medium">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 text-base font-medium"
            disabled={isLoading}
          >
            {isLoading ? "Verificando..." : "Continuar"}
          </Button>
        </form>

        <div className="mt-6 bg-blue-50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-blue-800 mb-2">Ejemplos para prueba:</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Ingrese cualquier correo válido para continuar.</li>
            <li>• Ingrese texto o números incompletos para simular datos no válidos.</li>
            <li>• Use "test@test.com" para simular usuario no encontrado.</li>
            <li>• Use "error@conexion.com" para simular error de conexión.</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
