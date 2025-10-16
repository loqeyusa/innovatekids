# Registration Flow Diagram

## Visual Flow Chart

```
┌─────────────────────────────────────────────────────────────────┐
│                         HOMEPAGE                                 │
│                  (RegistrationSection.tsx)                       │
└───────────────┬──────────────────┬──────────────────┬───────────┘
                │                  │                  │
                │                  │                  │
    ┌───────────▼──────────┐  ┌───▼──────────┐  ┌───▼──────────────┐
    │  Young Innovators    │  │ Teen Builders │  │ Solution Builders │
    │    (Ages 8-12)       │  │ (Ages 13-17)  │  │   (Ages 18+)      │
    │  [Register Now]      │  │[Register Now] │  │  [Register Now]   │
    └───────────┬──────────┘  └───┬──────────┘  └───┬───────────────┘
                │                  │                  │
                │                  │                  │
                ▼                  ▼                  ▼
    /register?program=      /register?program=    /register?program=
    young-innovators        teen-builders          solution-builders
                │                  │                  │
                └──────────────────┴──────────────────┘
                                   │
                                   ▼
                    ┌──────────────────────────────┐
                    │    Register.tsx              │
                    │  (Read URL param)            │
                    │  Normalize program name      │
                    │  Detect form type            │
                    └──────────────┬───────────────┘
                                   │
                    ┌──────────────┴────────────────┐
                    │                               │
                    ▼                               ▼
    ┌───────────────────────────────┐   ┌──────────────────────────┐
    │   isSolutionBuilders = false  │   │ isSolutionBuilders = true│
    │                               │   │                          │
    │  PARENT-CHILD FORM            │   │  SOLUTION BUILDERS FORM  │
    │  ========================     │   │  ======================  │
    │                               │   │                          │
    │  Parent/Guardian Info:        │   │  Individual Info:        │
    │   • Name                      │   │   • Name                 │
    │   • Email                     │   │   • Email                │
    │   • Phone                     │   │   • Phone                │
    │   • Country                   │   │   • Country              │
    │   • Location                  │   │   • Location             │
    │                               │   │   • Technical Background │
    │  Children (Multiple):         │   │   • About Yourself       │
    │   • Name                      │   │   • Current Project?     │
    │   • Age (8-17)                │   │                          │
    │   • Interests                 │   │  Submit to:              │
    │   • Experience                │   │  /api/solution-builders- │
    │                               │   │      registrations       │
    │  Program: [Pre-selected] 🔒   │   │                          │
    │                               │   │                          │
    │  Submit to:                   │   │                          │
    │  /api/registrations           │   │                          │
    └───────────────┬───────────────┘   └────────────┬─────────────┘
                    │                                │
                    └────────────┬───────────────────┘
                                 │
                                 ▼
                    ┌────────────────────────┐
                    │   Success Toast        │
                    │   Redirect to Home     │
                    └────────────────────────┘
```

## Program Mapping Table

| Homepage Card ID | URL Parameter | Form Type | Age Range | Database Table |
|-----------------|---------------|-----------|-----------|----------------|
| `young-innovators` | `young-innovators` | Parent-Child | 8-12 | `registrations` |
| `teen-builders` | `teen-builders` | Parent-Child | 13-17 | `registrations` |
| `future-leaders` | `solution-builders` | Individual | 18+ | `solution_builders_registrations` |

## Decision Logic

```typescript
// Step 1: Get program from URL
const programFromUrl = urlParams.get('program') || '';

// Step 2: Normalize program name
const normalizedProgram = programFromUrl === 'future-leaders' 
  ? 'solution-builders' 
  : programFromUrl;

// Step 3: Determine form type
const isSolutionBuilders = normalizedProgram === 'solution-builders';

// Step 4: Render appropriate form
if (isSolutionBuilders) {
  // Show Solution Builders Form (18+)
  // Fields: name, email, phone, country, location,
  //         technicalBackground, aboutYourself, currentProject
} else {
  // Show Parent-Child Form (under 18)
  // Fields: parentName, email, phone, country, location,
  //         children[] (name, age, interests, experience)
}
```

## Edge Cases Handled

### 1. Direct Navigation to /register (No Program Parameter)
**Behavior:** 
- `programFromUrl = ''`
- `normalizedProgram = ''`
- `isSolutionBuilders = false`
- Shows Parent-Child form with program dropdown ENABLED
- User can manually select program

### 2. Invalid Program Parameter
**Example:** `/register?program=invalid-program`
**Behavior:**
- `normalizedProgram = 'invalid-program'`
- `isSolutionBuilders = false`
- Shows Parent-Child form
- Program field shows empty/invalid selection
- User must select valid program

### 3. Future-Leaders vs Solution-Builders
**Both are treated as the same program:**
- `/register?program=future-leaders` → normalized to `solution-builders`
- `/register?program=solution-builders` → stays as `solution-builders`
- Both show the same Solution Builders form

## Form State Management

### Parent-Child Form
```typescript
const parentChildForm = useForm<InsertRegistration>({
  resolver: zodResolver(insertRegistrationSchema),
  defaultValues: {
    program: normalizedProgram,  // Pre-filled from URL
    parentName: "",
    email: "",
    phone: "",
    country: "",
    location: "",
    children: [{ name: "", age: "", interests: "", experience: "" }]
  }
});
```

### Solution Builders Form
```typescript
const solutionBuildersForm = useForm<InsertSolutionBuildersRegistration>({
  resolver: zodResolver(insertSolutionBuildersRegistrationSchema),
  defaultValues: {
    name: "",
    email: "",
    phone: "",
    country: "Kenya",  // Default country
    location: "",
    technicalBackground: "",
    aboutYourself: "",
    currentProject: "",
    justHereToLearn: "no",
  }
});
```

## User Journey Examples

### Journey 1: Parent Registering 10-year-old Child
1. Visit homepage
2. Read about "Young Innovators (Ages 8-12)"
3. Click "Register Now" on Young Innovators card
4. Redirected to `/register?program=young-innovators`
5. See hero: "Young Innovators Registration - Building Tomorrow's Innovators Today"
6. See info alert: "Young Innovators (8-12 years) - Building Tomorrow's Innovators Today"
7. Fill parent information (name, email, country, etc.)
8. Fill child information (name: "John", age: "10 years old")
9. Program field shows "Young Innovators (8-12 years)" and is disabled
10. Submit form → Success toast → Redirect to homepage

### Journey 2: Parent Registering Multiple Teens
1. Visit homepage
2. Click "Register Now" on Teen Builders card
3. Redirected to `/register?program=teen-builders`
4. Fill parent information
5. Fill first child information (age: 15)
6. Click "Add Another Child"
7. Fill second child information (age: 13)
8. Program shows "Teen Builders (13-17 years)" - disabled
9. Submit → Database stores both children with same registration

### Journey 3: Adult Registering for Solution Builders
1. Visit homepage
2. Click "Register Now" on Solution Builders card
3. Redirected to `/register?program=solution-builders`
4. See hero: "Solution Builders Registration - For Innovators Ready to Change the World"
5. Fill personal information
6. Fill technical background: "I'm a software engineer with 5 years experience..."
7. Fill about yourself: "I'm passionate about solving local problems..."
8. Select "Yes, I have a project"
9. Describe project: "Building a water management system..."
10. Submit → Saved to solution_builders_registrations table

## Form Differences Summary

| Feature | Parent-Child Form | Solution Builders Form |
|---------|------------------|----------------------|
| Target Age | Under 18 | 18 and above |
| Registration Type | Guardian + Children | Individual |
| Program Field | Yes (pre-selected) | No (implied) |
| Multiple Entries | Yes (multiple children) | No |
| Technical Background | No | Yes (required) |
| Project Information | No | Yes (optional) |
| Parent Info | Yes (required) | No |
| Database Table | `registrations` | `solution_builders_registrations` |
| API Endpoint | `/api/registrations` | `/api/solution-builders-registrations` |

## Success States

### Parent-Child Form Success:
```javascript
onSuccess: () => {
  toast({
    title: "Registration Successful!",
    description: "Only a limited number of people will be contacted since slots are limited.",
  });
  setLocation('/');  // Redirect to homepage
}
```

### Solution Builders Form Success:
```javascript
onSuccess: () => {
  toast({
    title: "Registration Successful!",
    description: "Thank you for joining the Solution Builders program. Our team will contact you soon.",
  });
  setTimeout(() => {
    setLocation("/");  // Redirect after 2 seconds
  }, 2000);
}
```

## Validation Rules

### Parent-Child Form:
- Program: required
- Parent Name: required
- Email: required, valid email format
- Country: required
- Location: required
- At least 1 child required
- Child Name: required
- Child Age: required

### Solution Builders Form:
- Name: required
- Email: required, valid email format
- Phone: required
- Country: required
- Location: required
- Technical Background: required
- About Yourself: required
- Current Project: optional (only if "Yes" selected)

