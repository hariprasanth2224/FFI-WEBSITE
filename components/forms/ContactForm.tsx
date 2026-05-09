'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

type FormData = {
  name: string
  email: string
  grade?: string
  school?: string
  message: string
}

export default function ContactForm() {
  const { register, handleSubmit } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/forms/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const json = await res.json()
        alert(json.message || 'Something went wrong')
        return
      }

      alert('Message sent')
    } catch (error) {
      alert('Network error')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Name" {...register('name', { required: true })} />
      <Input label="Email" type="email" {...register('email', { required: true })} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Grade" {...register('grade')} />
        <Input label="School" {...register('school')} />
      </div>
      <Input label="Message" {...register('message', { required: true })} />
      <Button type="submit">Send Message</Button>
    </form>
  )
}
