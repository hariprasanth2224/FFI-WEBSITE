'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

type FormData = {
  fullName: string
  email: string
  phone: string
  grade: string
  schoolName: string
  city: string
  programId: string
  planType: 'basic' | 'premium' | 'advanced'
}

export default function StudentRegistrationForm() {
  const { register, handleSubmit, formState } = useForm<FormData>({
    defaultValues: {
      planType: 'premium',
      grade: '10',
    },
  })

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const json = await res.json()
        alert(json.message || 'Something went wrong')
        return
      }

      alert('Registered successfully')
    } catch (error) {
      alert('Network error')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Full Name" {...register('fullName', { required: true })} />
      <Input label="Email" type="email" {...register('email', { required: true })} />
      <Input label="Phone" {...register('phone', { required: true })} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Grade" {...register('grade', { required: true })} />
        <Input label="City" {...register('city', { required: true })} />
      </div>
      <Input label="School Name" {...register('schoolName', { required: true })} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Program ID" {...register('programId', { required: true })} />
        <select className="w-full px-4 py-2 border rounded-base" {...register('planType')}>
          <option value="basic">Basic</option>
          <option value="premium">Premium</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>
      <Button type="submit">Register</Button>
    </form>
  )
}
