"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ArrowLeft, Shield, TriangleAlert } from "lucide-react"

interface TwoFactorVerificationProps {
  phoneNumber: string
  onBack: () => void
  onSuccess: () => void
}

export function TwoFactorVerification({ phoneNumber, onBack, onSuccess }: TwoFactorVerificationProps) {
  const [token, setToken] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [canResend, setCanResend] = useState(false)
  const [countdown, setCountdown] = useState(60)
  const [generatedToken, setGeneratedToken] = useState("")

  // Simulate token generation on component mount
  useEffect(() => {
    const newToken = Math.floor(100000 + Math.random() * 900000).toString()
    setGeneratedToken(newToken)
    console.log(`[DEMO] Token enviado al ${phoneNumber}: ${newToken}`)
  }, [phoneNumber])

  // Countdown timer for resend functionality
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [countdown])

  const handleTokenChange = (value: string) => {
    // Only allow numeric input and limit to 6 digits
    const numericValue = value.replace(/\D/g, "").slice(0, 6)
    setToken(numericValue)
    if (error) setError("")
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()

    if (token.length !== 6) {
      setError("El código debe tener 6 dígitos")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      // Simulate API call to verify token
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // CA°5: Token validation
      if (token !== generatedToken) {
        setError("Token ingresado no válido. Intente nuevamente, un nuevo token será enviado a su teléfono")
        // Generate new token
        const newToken = Math.floor(100000 + Math.random() * 900000).toString()
        setGeneratedToken(newToken)
        console.log(`[DEMO] Nuevo token enviado al ${phoneNumber}: ${newToken}`)
        setToken("")
        setCountdown(60)
        setCanResend(false)
      } else {
        // Success
        onSuccess()
      }
    } catch (error) {
      setError("Ha ocurrido un error durante la verificación. Intente nuevamente")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendToken = async () => {
    setIsResending(true)
    setError("")

    try {
      // Simulate API call to resend token
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Generate new token
      const newToken = Math.floor(100000 + Math.random() * 900000).toString()
      setGeneratedToken(newToken)
      console.log(`[DEMO] Nuevo token enviado al ${phoneNumber}: ${newToken}`)

      setToken("")
      setCountdown(60)
      setCanResend(false)
    } catch (error) {
      setError("No se pudo reenviar el código. Intente nuevamente")
    } finally {
      setIsResending(false)
    }
  }

  const formatPhoneNumber = (phone: string) => {
    // Mask phone number for security (show only last 4 digits)
    if (phone.length > 4) {
      return `****${phone.slice(-4)}`
    }
    return phone
  }

  return (
    <Card className="w-full bg-white shadow-lg border-0">
      <CardHeader className="text-center pb-6">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="absolute left-4 top-4 p-2 hover:bg-gray-100">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Verificación en Dos Pasos</h2>
        <p className="text-gray-600 text-sm">
          Ingrese el código de verificación enviado a {formatPhoneNumber(phoneNumber)}
        </p>
      </CardHeader>
      <CardContent className="px-8 pb-8">
        <div className="space-y-6">
          <form onSubmit={handleVerify} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="token" className="text-sm font-medium text-gray-700">
                Código de Verificación <span className="text-red-500">*</span>
              </Label>
              <Input
                id="token"
                type="text"
                inputMode="numeric"
                placeholder="000000"
                value={token}
                onChange={(e) => handleTokenChange(e.target.value)}
                className="text-center text-lg tracking-widest border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                maxLength={6}
                required
              />
              <p className="text-xs text-gray-500 text-center">Ingrese el código de 6 dígitos</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <TriangleAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 text-base font-medium"
              disabled={isLoading || token.length !== 6}
            >
              {isLoading ? "Verificando..." : "Continuar"}
            </Button>
          </form>

          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Ejemplo para prueba:</h3>
            <div className="text-sm text-blue-700 space-y-1">
              <p>
                • El token actual es: <strong>{generatedToken}</strong>
              </p>
              <p>• Ingrese texto incompleto para simular error de validación</p>
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">¿No recibiste el código?</p>
            {canResend ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleResendToken}
                disabled={isResending}
                className="text-sm bg-transparent border-gray-300 hover:bg-gray-50"
              >
                {isResending ? "Reenviando..." : "Reenviar Código"}
              </Button>
            ) : (
              <p className="text-sm text-gray-500">Reenviar en {countdown}s</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
