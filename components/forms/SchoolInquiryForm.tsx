'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

type FormData = {
  schoolName: string
  principalName: string
  email: string
  phone: string
  city: string
  studentCount: number
  preferredDate: string
  message?: string
}

export default function SchoolInquiryForm() {
  const { register, handleSubmit } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/forms/partnership', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const json = await res.json()
        alert(json.message || 'Something went wrong')
        return
      }

      alert('Inquiry submitted')
    } catch (error) {
      alert('Network error')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="School Name" {...register('schoolName', { required: true })} />
      <Input label="Principal Name" {...register('principalName', { required: true })} />
      <Input label="Email" type="email" {...register('email', { required: true })} />
      <Input label="Phone" {...register('phone', { required: true })} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="City" {...register('city', { required: true })} />
        <Input label="Student Count" type="number" {...register('studentCount', { required: true })} />
      </div>
      <Input label="Preferred Date" type="date" {...register('preferredDate', { required: true })} />
      <Input label="Message" {...register('message')} />
      <Button type="submit">Submit Inquiry</Button>
    </form>
  )
}
