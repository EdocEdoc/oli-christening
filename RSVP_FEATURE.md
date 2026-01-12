# RSVP Feature Implementation

## Overview

Added an elegant RSVP call-to-action with email input reveal and confirmation screen redirect.

## Features Implemented

### 1. RSVP Button

- Beautiful gradient button (rose-400 to pink-500) with rounded-full styling
- Smooth hover and tap animations using Framer Motion
- Positioned at the bottom of the invitation page

### 2. Email Input Reveal

- Elegant animation when RSVP button is clicked
- Email input field appears with smooth fade-in and height expansion
- Input field features:
  - Rounded-full design matching the aesthetic
  - Rose-colored border with focus states
  - Semi-transparent white background with backdrop blur
  - Centered placeholder text
  - Email validation (required field)

### 3. Confirmation Screen

- Redirects to a new screen after email submission
- Maintains the same beautiful watercolor background
- Same decorative elements (stars, flowers, animations)
- Simple confirmation message:
  - "Thank You!" in large script font (pink-600)
  - "We've received your RSVP" subtitle
- Centered layout with fade-in animation

## Technical Details

### State Management

- `showRsvpInput`: Controls visibility of email input form
- `email`: Stores user's email address
- `rsvpSubmitted`: Triggers redirect to confirmation screen

### Animations

- Button: Scale on hover (1.05) and tap (0.95)
- Email form: Opacity and height animation (0.5s ease-out)
- Input field: Delayed fade-in (0.2s delay)
- Confirmation: Scale and opacity animation (0.6s)

### Styling

- Uses Tailwind v4 custom gradient utility (`bg-linear-to-r`)
- Consistent rose/pink color scheme
- Maintains the elegant, faith-centered aesthetic
- Fully responsive design

## Files Modified

1. `/src/App.tsx` - Main component with RSVP logic
2. `/src/index.css` - Added Tailwind v4 gradient utility

## User Flow

1. User views the christening invitation
2. User clicks "RSVP Now" button
3. Email input field elegantly reveals
4. User enters email and clicks "Confirm RSVP"
5. Screen transitions to confirmation page with same background
6. User sees "Thank You!" message

## Future Enhancements (Not Implemented)

- Backend integration to store RSVP emails
- Email validation feedback
- Custom content on confirmation screen
- Back button to return to invitation
