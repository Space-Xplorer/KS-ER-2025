import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request) {
  const { email, phone } = await request.json()

  if (!email || !phone) {
    return NextResponse.json({ message: 'Email and phone are required' }, { status: 400 })
  }

  const csvLine = `${new Date().toISOString()},${email},${phone}\n`
  const filePath = path.join(process.cwd(), 'public', 'registrations.csv')

  try {
    // Check if file exists, if not, write headers
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, 'timestamp,email,phone\n')
    }
    
    fs.appendFileSync(filePath, csvLine)
    return NextResponse.json({ message: 'Registration successful' }, { status: 200 })
  } catch (error) {
    console.error('Failed to write to CSV', error)
    return NextResponse.json({ message: 'Failed to save registration' }, { status: 500 })
  }
}
