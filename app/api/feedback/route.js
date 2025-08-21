import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request) {
  const { rating, feedback } = await request.json()

  if (!rating) {
    return NextResponse.json({ message: 'Rating is required' }, { status: 400 })
  }

  const csvLine = `${new Date().toISOString()},${rating},"${feedback}"\n`
  const filePath = path.join(process.cwd(), 'public', 'feedback.csv')

  try {
    // Check if file exists, if not, write headers
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, 'timestamp,rating,feedback\n')
    }
    
    fs.appendFileSync(filePath, csvLine)
    return NextResponse.json({ message: 'Feedback submitted' }, { status: 200 })
  } catch (error) {
    console.error('Failed to write to CSV', error)
    return NextResponse.json({ message: 'Failed to save feedback' }, { status: 500 })
  }
}
