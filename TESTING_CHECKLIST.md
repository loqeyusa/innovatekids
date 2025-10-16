# Dynamic Registration Testing Checklist

## Quick Start Testing

### Test 1: Young Innovators Registration ✓
**Steps:**
1. ✓ Navigate to homepage (`http://localhost:5000` or your dev URL)
2. ✓ Scroll to "Programs for Every Age" section
3. ✓ Click "Register Now" on **Young Innovators** card (8-12 years)
4. ✓ Verify URL changes to `/register?program=young-innovators`

**Expected Results:**
- ✓ Hero section shows "Young Innovators Registration"
- ✓ Badge shows "Young Innovators Program"
- ✓ Description: "Building Tomorrow's Innovators Today"
- ✓ Info alert displays program details
- ✓ Form title: "Parent/Guardian Registration"
- ✓ Program dropdown shows "Young Innovators (8-12 years)" and is **DISABLED**
- ✓ Helper text: "Program pre-selected based on your choice from the homepage"
- ✓ Parent/Guardian Information section visible
- ✓ Children Information section visible
- ✓ Age selector shows ages 8-17

**Fill & Submit:**
- Parent Name: Test Parent
- Email: parent@test.com
- Country: Select any
- Location: Select any
- Child Name: Test Child
- Age: Select (8-12 range)
- Click "Submit Registration"
- ✓ Success toast appears
- ✓ Redirected to homepage

---

### Test 2: Teen Builders Registration ✓
**Steps:**
1. ✓ Navigate to homepage
2. ✓ Scroll to "Programs for Every Age" section
3. ✓ Click "Register Now" on **Teen Builders** card (13-17 years)
4. ✓ Verify URL changes to `/register?program=teen-builders`

**Expected Results:**
- ✓ Hero section shows "Teen Builders Registration"
- ✓ Badge shows "Teen Builders Program"
- ✓ Description: "Empowering Teens to Build Real Solutions"
- ✓ Info alert displays program details
- ✓ Form title: "Parent/Guardian Registration"
- ✓ Program dropdown shows "Teen Builders (13-17 years)" and is **DISABLED**
- ✓ Helper text: "Program pre-selected based on your choice from the homepage"
- ✓ Same parent-child form as Young Innovators

**Test Multiple Children:**
- Fill parent information
- Fill first child (age 15)
- ✓ Click "Add Another Child"
- Fill second child (age 13)
- ✓ Verify both children sections are visible
- ✓ Verify trash icon appears next to each child (can remove)
- Submit and verify success

---

### Test 3: Solution Builders Registration ✓
**Steps:**
1. ✓ Navigate to homepage
2. ✓ Scroll to "Programs for Every Age" section
3. ✓ Click "Register Now" on **Solution Builders** card (18+)
4. ✓ Verify URL changes to `/register?program=solution-builders`

**Expected Results:**
- ✓ Hero section shows "Solution Builders Registration"
- ✓ Badge shows "Solution Builders Program"
- ✓ Description: "For Innovators Ready to Change the World"
- ✓ Info alert displays program details
- ✓ Form title: "Your Information" (NOT "Parent/Guardian")
- ✓ **NO program dropdown** (not needed for adult registration)
- ✓ **NO parent section**
- ✓ **NO children section**
- ✓ Technical Background field visible (textarea)
- ✓ About Yourself field visible (textarea)
- ✓ "Are you currently working on a project?" radio buttons visible

**Test Project Field:**
- Select "Yes, I have a project"
- ✓ Verify project description textarea appears
- Select "Just here to learn"
- ✓ Verify project textarea disappears
- Fill all required fields
- Submit and verify success

---

### Test 4: Direct Navigation (No Program) ✓
**Steps:**
1. ✓ Navigate directly to `/register` (without query parameter)

**Expected Results:**
- ✓ Shows parent-child form (default)
- ✓ Program dropdown is **ENABLED** (not disabled)
- ✓ **NO helper text** about pre-selection
- ✓ User can manually select program
- ✓ No info alert shown (no program selected)
- ✓ Hero shows generic "Join Our Innovation Community"

---

### Test 5: Invalid Program Parameter ✓
**Steps:**
1. ✓ Navigate to `/register?program=invalid-program`

**Expected Results:**
- ✓ Shows parent-child form
- ✓ Program dropdown is **DISABLED**
- ✓ May show validation error on submit
- ✓ User should select valid program or go back to homepage

---

### Test 6: Back Navigation ✓
**From any registration page:**
- ✓ Click "Back to Home" button (top left)
- ✓ Verify redirected to homepage
- ✓ No data is submitted

---

### Test 7: Form Validation ✓

**Parent-Child Form:**
- ✓ Try submitting empty form → Validation errors appear
- ✓ Fill only parent info, leave child empty → Error: child required
- ✓ Fill invalid email → Email validation error
- ✓ Leave country empty → Country required error
- ✓ All validation messages display correctly

**Solution Builders Form:**
- ✓ Try submitting empty → All required field errors appear
- ✓ Leave technical background empty → Error
- ✓ Leave about yourself empty → Error
- ✓ Phone number validation
- ✓ Email validation

---

### Test 8: Responsive Design ✓
**Test on different screen sizes:**
- ✓ Desktop (1920px)
- ✓ Tablet (768px)
- ✓ Mobile (375px)

**Verify:**
- ✓ Forms are responsive
- ✓ Hero section scales properly
- ✓ Info alert is readable
- ✓ Buttons are accessible
- ✓ Dropdowns work correctly
- ✓ Forms don't overflow

---

### Test 9: Country & Location Selection ✓

**Parent-Child Form:**
- ✓ Select different countries
- ✓ Verify location dropdown updates with correct states/counties
- ✓ Try: Kenya → shows Kenyan counties
- ✓ Try: United States → shows US states
- ✓ Try: India → shows Indian states

**Solution Builders Form:**
- ✓ Country defaults to "Kenya"
- ✓ Country field is disabled
- ✓ Location shows Kenyan counties

---

### Test 10: End-to-End Data Flow ✓

**Young Innovators:**
1. ✓ Complete full registration from homepage click to submission
2. ✓ Verify data saved to `registrations` table
3. ✓ Check program field = "young-innovators"
4. ✓ Check children array is populated correctly
5. ✓ Success toast appears
6. ✓ Redirects to homepage

**Solution Builders:**
1. ✓ Complete full registration from homepage click to submission
2. ✓ Verify data saved to `solution_builders_registrations` table
3. ✓ Check technical background saved
4. ✓ Check project info saved (if applicable)
5. ✓ Success toast appears
6. ✓ Redirects after 2 seconds

---

## Quick Test Commands

```bash
# Start dev server
npm run dev

# Check console for errors
# Open browser devtools → Console tab

# Check network requests
# Open browser devtools → Network tab
# Submit form and verify:
#   - POST to /api/registrations (for under 18)
#   - POST to /api/solution-builders-registrations (for 18+)
#   - Status: 200 OK

# Check database
# Verify records are created in correct tables
```

---

## Common Issues & Solutions

### Issue: Program not pre-selected
**Solution:** 
- Check URL has `?program=` parameter
- Verify program ID matches one of: `young-innovators`, `teen-builders`, `solution-builders`

### Issue: Wrong form displayed
**Solution:**
- Check `isSolutionBuilders` logic in Register.tsx
- Verify normalization: `future-leaders` → `solution-builders`

### Issue: Validation errors on submit
**Solution:**
- Check all required fields are filled
- Verify email format
- Check at least one child is added (for parent-child form)

### Issue: Form not submitting
**Solution:**
- Open browser console for errors
- Check network tab for failed requests
- Verify backend endpoints are running
- Check database connection

---

## Success Criteria

✅ All program cards navigate to correct URLs with parameters
✅ Correct form displays based on program selected
✅ Program is pre-selected and disabled when coming from homepage
✅ Solution Builders shows adult form without parent/child sections
✅ Young Innovators & Teen Builders show parent-child form
✅ Form validation works correctly
✅ Data submits to correct endpoints
✅ Success messages display
✅ Redirects work after submission
✅ No console errors
✅ Responsive on all devices

---

## Browser Testing Matrix

| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | Latest  | ✓ Test |
| Firefox | Latest  | ✓ Test |
| Safari  | Latest  | ✓ Test |
| Edge    | Latest  | ✓ Test |
| Mobile Safari | iOS 14+ | ✓ Test |
| Mobile Chrome | Android | ✓ Test |

---

## Accessibility Testing

- ✓ Keyboard navigation works (Tab through form)
- ✓ All form fields have labels
- ✓ Error messages are announced
- ✓ Focus states are visible
- ✓ Color contrast meets WCAG standards
- ✓ Screen reader friendly

---

## Performance Testing

- ✓ Page loads in < 3 seconds
- ✓ Form submission completes in < 2 seconds
- ✓ No memory leaks
- ✓ No unnecessary re-renders
- ✓ Images load efficiently

---

## Final Sign-Off

**Tested By:** _________________
**Date:** _________________
**Status:** ☐ Pass  ☐ Fail  ☐ Needs Revision

**Notes:**
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

