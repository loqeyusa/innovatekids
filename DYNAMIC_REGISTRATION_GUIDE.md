# Dynamic Registration System - Implementation Guide

## Overview
Your registration system now supports dynamic routing that displays different forms based on the program selected from the homepage. This ensures age-appropriate registration flows and collects the right information for each program.

## How It Works

### 1. **Homepage Program Cards** (`client/src/components/RegistrationSection.tsx`)
The homepage displays three program cards:

- **Young Innovators** (Ages 8-12)
  - Program ID: `young-innovators`
  - Requires parent/guardian registration
  
- **Teen Builders** (Ages 13-17)
  - Program ID: `teen-builders`
  - Requires parent/guardian registration
  
- **Solution Builders** (Ages 18+)
  - Program ID: `solution-builders` (internally stored as `future-leaders`)
  - Direct individual registration

### 2. **Dynamic Routing Flow**

#### When a user clicks on a program card:
```javascript
// From RegistrationSection.tsx
handleRegister(programId) {
  const programParam = programId === "future-leaders" ? "solution-builders" : programId;
  setLocation(`/register?program=${programParam}`);
}
```

This navigates to: `/register?program=young-innovators` or `/register?program=teen-builders` or `/register?program=solution-builders`

### 3. **Registration Page Logic** (`client/src/pages/Register.tsx`)

#### Program Detection:
```javascript
// Extract program from URL query parameter
const urlParams = new URLSearchParams(location.split('?')[1] || '');
const programFromUrl = urlParams.get('program') || '';

// Normalize program name
const normalizedProgram = programFromUrl === 'future-leaders' ? 'solution-builders' : programFromUrl;
const isSolutionBuilders = normalizedProgram === 'solution-builders';
```

#### Form Selection:
- **If `isSolutionBuilders === true`**: Display Solution Builders form (18+ individual registration)
- **If `isSolutionBuilders === false`**: Display Parent-Child form (under 18 with guardian)

## Form Types

### 1. Parent-Child Registration Form (Young Innovators & Teen Builders)

**Collected Information:**

**Parent/Guardian Section:**
- Full Name *
- Email Address *
- Phone Number
- Country *
- Location (City/County/State) *

**Children Section:** (Can add multiple children)
- Child's Name *
- Child's Age * (8-17 years)
- Interests & Hobbies
- Previous Experience

**Features:**
- Program field is pre-selected and disabled (based on URL parameter)
- Supports multiple children registration
- Age range selector (8-17 years)
- Displays message: "Program pre-selected based on your choice from the homepage"

**Submission Endpoint:** `POST /api/registrations`

### 2. Solution Builders Form (18+ Individual Registration)

**Collected Information:**
- Full Name *
- Email Address *
- Phone Number *
- Country * (Defaults to Kenya)
- Location (County/City) *
- Technical Background * (textarea)
- Tell Me More About Yourself * (textarea)
- Are you currently working on a project? * (Yes/No radio)
  - If Yes: Project description (textarea)
  
**Features:**
- More detailed technical information
- Individual registration (no guardian needed)
- Project-focused questions
- Option to indicate "Just here to learn"

**Submission Endpoint:** `POST /api/solution-builders-registrations`

## User Experience Enhancements

### Visual Indicators:

1. **Hero Section**
   - Badge displays: `[Program Name] Program`
   - Title shows: `[Program Name] Registration`
   - Description shows program-specific tagline

2. **Info Alert**
   - Displays program details: name, age range, and description
   - Positioned above the form for clarity

3. **Program Pre-selection**
   - Program dropdown is disabled when coming from homepage
   - Shows helper text: "Program pre-selected based on your choice from the homepage"

## Data Schemas

### Parent-Child Registration Schema:
```typescript
{
  program: string (required),
  parentName: string (required),
  email: string (required),
  phone: string (optional),
  country: string (required),
  location: string (required),
  children: Array<{
    name: string (required),
    age: string (required),
    interests: string (optional),
    experience: string (optional)
  }> (min 1 child required)
}
```

### Solution Builders Schema:
```typescript
{
  name: string (required),
  email: string (required),
  phone: string (required),
  country: string (required),
  location: string (required),
  technicalBackground: string (required),
  aboutYourself: string (required),
  currentProject: string (optional),
  justHereToLearn: string (default: "no")
}
```

## Testing the Flow

### Test Case 1: Young Innovators
1. Navigate to homepage
2. Click "Register Now" on Young Innovators card
3. Verify: URL is `/register?program=young-innovators`
4. Verify: Parent-Child form is displayed
5. Verify: Program dropdown shows "Young Innovators (8-12 years)" and is disabled
6. Verify: Hero section shows "Young Innovators Registration"

### Test Case 2: Teen Builders
1. Navigate to homepage
2. Click "Register Now" on Teen Builders card
3. Verify: URL is `/register?program=teen-builders`
4. Verify: Parent-Child form is displayed
5. Verify: Program dropdown shows "Teen Builders (13-17 years)" and is disabled
6. Verify: Hero section shows "Teen Builders Registration"

### Test Case 3: Solution Builders
1. Navigate to homepage
2. Click "Register Now" on Solution Builders card
3. Verify: URL is `/register?program=solution-builders`
4. Verify: Solution Builders form is displayed (no parent section)
5. Verify: Form asks for technical background and project information
6. Verify: Hero section shows "Solution Builders Registration"

## Backend Routes

Ensure these endpoints are configured:

```typescript
// For under 18 registrations (Young Innovators & Teen Builders)
POST /api/registrations
Body: InsertRegistration

// For 18+ registrations (Solution Builders)
POST /api/solution-builders-registrations
Body: InsertSolutionBuildersRegistration
```

## Key Files Modified

1. `client/src/pages/Register.tsx`
   - Added program normalization
   - Enhanced hero section with dynamic content
   - Added info alert for selected program
   - Disabled program selector when pre-selected
   - Added helper text for pre-selected programs

2. `client/src/components/RegistrationSection.tsx`
   - Already had `handleRegister` function for routing
   - Maps program IDs correctly

## Success Indicators

✅ Clicking any program card navigates to registration with correct query parameter
✅ Registration page displays appropriate form based on program
✅ Under-18 programs show parent-child form
✅ Solution Builders shows individual adult form
✅ Program field is pre-selected and locked
✅ Hero section dynamically shows selected program details
✅ Forms submit to correct endpoints
✅ Success messages redirect back to homepage

## Future Enhancements

Consider implementing:
- Age validation (ensure child ages match selected program)
- Program-specific pricing display
- Conditional fields based on child age within parent form
- Email confirmation with program-specific details
- Dashboard for tracking registrations by program

