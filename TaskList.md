# 50 React Hook Form + Zod Tasks (Detailed Requirements)

## 🎯 Level 1: Foundation (Task 1-10)

### Task 1: Simple Login Form

**Requirements:**

- Fields: Email, Password
- Validations:
  - Email: valid format, required
  - Password: minimum 6 characters, required
- Features:
  - Show/hide password toggle
  - Display error messages below each field
  - Disable submit button while submitting
  - Show loading state on submit
  - Success message after submission

**Steps:**

1. Create Zod schema with email and password validation
2. Setup react-hook-form with zodResolver
3. Create input fields with register
4. Add password visibility toggle icon
5. Handle form submission with async function
6. Display validation errors
7. Add loading state during submit

---

### Task 2: Registration Form

**Requirements:**

- Fields: Full Name, Email, Password, Confirm Password
- Validations:
  - Full Name: min 3 characters, only letters and spaces
  - Email: valid format, required
  - Password: min 8 chars, 1 uppercase, 1 number, 1 special char
  - Confirm Password: must match password
- Features:
  - Real-time password strength indicator (weak/medium/strong)
  - Show password requirements checklist
  - Clear all fields after successful submission

**Steps:**

1. Create complex Zod schema with custom refinements
2. Add password matching validation using `.refine()`
3. Calculate password strength using watch()
4. Display strength indicator with colors
5. Show requirements checklist with checkmarks
6. Reset form after successful submission

---

### Task 3: Forgot Password Form

**Requirements:**

- Fields: Email
- Validations:
  - Email: valid format, required
  - Custom: check if email exists (mock check)
- Features:
  - Custom error message if email not found
  - Success message with instructions
  - Resend link option (disabled for 60 seconds)
  - Timer countdown for resend button

**Steps:**

1. Create Zod schema for email
2. Add custom async validation (simulate API call)
3. Implement countdown timer for resend
4. Disable button during countdown
5. Show different UI states (initial, loading, success, error)

---

### Task 4: Newsletter Subscription

**Requirements:**

- Fields: Email, Terms & Conditions checkbox
- Validations:
  - Email: valid format, no disposable emails
  - Checkbox: must be checked
- Features:
  - Display terms in modal when clicked
  - Show success animation after subscribe
  - Prevent duplicate subscriptions (check localStorage)
  - Add unsubscribe option with confirmation

**Steps:**

1. Create Zod schema with custom email validation
2. Add checkbox validation (boolean must be true)
3. Implement modal for terms
4. Check localStorage for existing subscription
5. Add success animation (confetti or checkmark)
6. Store subscription in localStorage

---

### Task 5: Contact Form

**Requirements:**

- Fields: Name, Email, Subject (dropdown), Message
- Validations:
  - Name: 3-50 characters
  - Email: valid format
  - Subject: required selection from options
  - Message: 10-500 characters with live counter
- Features:
  - Character counter for message (show remaining)
  - Subject options: General, Support, Sales, Feedback
  - Clear form button with confirmation
  - Copy message to clipboard option

**Steps:**

1. Create Zod schema with length validations
2. Implement live character counter using watch()
3. Create subject dropdown with default value
4. Add character count display (500 - current)
5. Implement clear form with confirm dialog
6. Add clipboard copy functionality

---

### Task 6: Search Filter Form

**Requirements:**

- Fields: Search input, Category filter, Sort by
- Validations:
  - Search: minimum 3 characters (only when not empty)
  - Category: optional selection
  - Sort: required selection
- Features:
  - Debounced search (500ms delay)
  - Show search suggestions (mock data)
  - Clear search button
  - Display active filters count
  - Submit on Enter key

**Steps:**

1. Create Zod schema with conditional validation
2. Implement debounced input using useEffect
3. Show loading indicator during debounce
4. Display filtered results count
5. Add keyboard shortcuts (Enter to submit, Esc to clear)
6. Show active filters as chips/badges

---

### Task 7: OTP Verification Form

**Requirements:**

- Fields: 6 separate OTP digit inputs OR single input
- Validations:
  - Each digit: single number (0-9)
  - Complete OTP: exactly 6 digits
- Features:
  - Auto-focus next input after entering digit
  - Auto-submit when all 6 digits entered
  - Paste support (paste 6-digit code)
  - Resend OTP option (disabled for 120 seconds)
  - Auto-focus first input on load

**Steps:**

1. Create Zod schema for 6-digit validation
2. Implement auto-focus logic between inputs
3. Handle paste event to fill all inputs
4. Add auto-submit when complete
5. Implement resend timer with countdown
6. Add backspace to previous input functionality

---

### Task 8: Age Verification Form

**Requirements:**

- Fields: Date of Birth (date picker OR day/month/year dropdowns)
- Validations:
  - Must be 18+ years old
  - Date must be in the past
  - Year between 1900 and current year
- Features:
  - Calculate exact age in years
  - Show error if underage
  - Remember verification (localStorage for 24 hours)
  - Different UI for verified users

**Steps:**

1. Create Zod schema with custom date validation
2. Calculate age from date of birth
3. Add 18+ validation logic
4. Store verification in localStorage with timestamp
5. Check localStorage on mount
6. Add expiry logic (24 hours)

---

### Task 9: Feedback Form

**Requirements:**

- Fields: Rating (1-5 stars), Comment (optional if 4-5 stars, required if 1-3)
- Validations:
  - Rating: required, must select 1-5
  - Comment: required only if rating ≤ 3, min 10 chars
- Features:
  - Interactive star rating (hover effect)
  - Conditional comment field visibility
  - Thank you message based on rating
  - Send feedback to console/mock API

**Steps:**

1. Create Zod schema with conditional validation
2. Implement star rating component
3. Use watch() to get rating value
4. Show/hide comment field based on rating
5. Add dynamic validation for comment
6. Display appropriate thank you message

---

### Task 10: Quick Poll Form

**Requirements:**

- Fields: Multiple choice question (radio), "Other" text input
- Validations:
  - Must select one option
  - If "Other" selected, text is required (min 3 chars)
- Features:
  - Show poll results after submission (percentage bars)
  - Disable form after voting
  - Store vote in localStorage (prevent duplicate votes)
  - Animate results bars

**Steps:**

1. Create Zod schema with conditional "other" validation
2. Implement radio group with custom option
3. Show/hide text input when "Other" selected
4. Calculate and display percentages
5. Add CSS animations for result bars
6. Check localStorage to prevent duplicate votes

---

## 🎯 Level 2: Intermediate Forms (Task 11-20)

### Task 11: Profile Update Form

**Requirements:**

- Fields: Avatar (image upload), Full Name, Bio, Email, Phone
- Validations:
  - Avatar: max 2MB, only jpg/png
  - Full Name: 3-50 characters
  - Bio: max 200 characters
  - Email: valid format
  - Phone: valid format (e.g., +880XXXXXXXXXX)
- Features:
  - Pre-fill form with existing user data
  - Avatar preview before upload
  - Remove/change avatar option
  - Unsaved changes warning (if user tries to leave)
  - Show "Save" button only when form is dirty

**Steps:**

1. Create Zod schema with file validation
2. Use defaultValues to pre-fill form
3. Implement image preview functionality
4. Add file size and type validation
5. Track form state using formState.isDirty
6. Add beforeunload event listener for unsaved changes
7. Display image preview with remove option

---

### Task 12: Address Form

**Requirements:**

- Fields: Street Address, Apt/Suite, City, State/Province, Zip/Postal Code, Country
- Validations:
  - Country-specific zip code validation (US: 5 digits, CA: A1A 1A1, BD: 4 digits)
  - Required fields vary by country
  - State/Province: dropdown based on selected country
- Features:
  - Country dropdown changes zip format hint
  - Auto-format zip code as user types
  - Google Maps address autocomplete (mock)
  - Current location button (mock)

**Steps:**

1. Create Zod schema with country-based conditional validation
2. Watch country field to update validations
3. Dynamic state/province options based on country
4. Implement auto-formatting for zip codes
5. Show format hint below zip code field
6. Add address validation using .superRefine()

---

### Task 13: Payment Method Form

**Requirements:**

- Fields: Card Number, Cardholder Name, Expiry (MM/YY), CVV
- Validations:
  - Card Number: 16 digits, valid Luhn algorithm
  - Name: only letters and spaces
  - Expiry: future date, format MM/YY
  - CVV: 3-4 digits based on card type
- Features:
  - Auto-format card number (XXXX XXXX XXXX XXXX)
  - Detect card type (Visa, Mastercard, etc.) and show icon
  - Auto-format expiry (MM/YY)
  - Flip card animation when CVV focused
  - Save card option (checkbox)

**Steps:**

1. Create Zod schema with Luhn validation
2. Implement card number formatting
3. Detect card type using first digits
4. Auto-format expiry date input
5. Create card flip animation with CSS
6. Add CVV length validation based on card type

---

### Task 14: Job Application Form

**Requirements:**

- Fields: Full Name, Email, Phone, Position, Resume (PDF/DOCX), Cover Letter (textarea)
- Validations:
  - Resume: required, max 5MB, only PDF/DOCX
  - Cover Letter: 50-500 words
  - Position: dropdown selection required
- Features:
  - File upload with drag & drop
  - Show file name and size after upload
  - Remove uploaded file option
  - Word count for cover letter
  - Save as draft (localStorage)
  - Load draft on return

**Steps:**

1. Create Zod schema with file and word count validation
2. Implement drag & drop file upload
3. Display file details (name, size, type)
4. Count words in textarea using watch()
5. Save form data to localStorage
6. Load draft data on component mount
7. Add "Clear Draft" option

---

### Task 15: Multi-select Form

**Requirements:**

- Fields: Skills (checkbox group), Experience Level (radio)
- Validations:
  - Skills: minimum 3, maximum 10 selections
  - Experience: required
- Features:
  - Show selected count (e.g., "5/10 selected")
  - Disable checkboxes when max reached
  - Search/filter skills
  - Select All / Deselect All buttons
  - Show selected skills as removable chips

**Steps:**

1. Create Zod schema with array min/max validation
2. Implement checkbox group with Controller
3. Watch array length to show count
4. Disable unchecked boxes when max reached
5. Add search filter for skills
6. Implement select/deselect all logic
7. Display selected items as chips with remove option

---

### Task 16: Conditional Form

**Requirements:**

- Fields: Account Type (radio: Personal/Business), conditional fields based on type
  - Personal: Date of Birth, Gender
  - Business: Company Name, Tax ID, Industry
- Validations:
  - All conditional fields required based on account type
  - Tax ID: format validation (XX-XXXXXXX)
- Features:
  - Smooth transition when switching types
  - Clear conditional fields when type changes
  - Remember selections if user switches back
  - Different submit button text based on type

**Steps:**

1. Create Zod discriminated union schema
2. Watch account type field
3. Conditionally render fields with animation
4. Clear conditional fields using setValue()
5. Store temporary data when switching
6. Apply different validation rules per type

---

### Task 17: Dynamic Field Form

**Requirements:**

- Fields: Add/remove multiple phone numbers (min 1, max 5)
- Validations:
  - Each phone: valid format
  - At least 1 phone required
  - No duplicate numbers
  - Label for each phone (Home, Work, Mobile)
- Features:
  - Add button (disabled at max)
  - Remove button (disabled at min)
  - Drag to reorder phone numbers
  - Set primary phone (radio)

**Steps:**

1. Create Zod schema with array validation
2. Use useFieldArray hook
3. Implement add/remove functionality
4. Validate for duplicates using .refine()
5. Add drag & drop reordering (react-beautiful-dnd or native)
6. Implement primary phone radio selection
7. Show error if duplicate found

---

### Task 18: Form with Tabs

**Requirements:**

- Tabs: Personal Info, Address, Preferences
- Fields:
  - Tab 1: Name, Email, Phone, DOB
  - Tab 2: Street, City, State, Zip, Country
  - Tab 3: Newsletter (checkbox), Language (dropdown), Theme (radio)
- Validations:
  - All required fields per tab
  - Can't switch tabs if current tab has errors
- Features:
  - Show validation icon on each tab
  - Highlight active tab
  - Submit button always visible
  - Show error summary

**Steps:**

1. Create combined Zod schema
2. Implement tab navigation
3. Validate current tab before switching using trigger()
4. Show error/success icons on tabs
5. Collect all errors and display summary
6. Keep submit button accessible from all tabs

---

### Task 19: Date Range Picker Form

**Requirements:**

- Fields: Start Date, End Date, Reason (dropdown)
- Validations:
  - Start Date: must be today or future
  - End Date: must be after start date
  - Date range: max 30 days
  - Reason: required
- Features:
  - Calendar date picker
  - Show total days selected
  - Highlight weekends differently
  - Block past dates
  - Quick select options (This Week, Next Week, This Month)

**Steps:**

1. Create Zod schema with date comparison
2. Implement date picker (react-datepicker or native)
3. Watch start date to set min end date
4. Calculate days between dates
5. Add quick select buttons
6. Validate max range using .refine()

---

### Task 20: Auto-save Form

**Requirements:**

- Fields: Title, Description, Tags (multi-select), Status (dropdown)
- Validations:
  - Title: 5-100 characters
  - Description: 10-1000 characters
  - Tags: 1-5 selections
  - Status: required
- Features:
  - Auto-save to localStorage every 30 seconds
  - Show "Last saved at [time]" indicator
  - Show "Saving..." indicator during save
  - Manual save button
  - Load saved data on mount
  - Show unsaved changes indicator

**Steps:**

1. Create Zod schema
2. Implement auto-save with setInterval
3. Watch all fields for changes using watch()
4. Update last saved timestamp
5. Show saving indicator
6. Load from localStorage on mount
7. Clear localStorage after final submit

---

## 🎯 Level 3: Advanced Forms (Task 21-30)

### Task 21: Multi-step Wizard (3 Steps)

**Requirements:**

- Step 1: Account (Username, Email, Password)
- Step 2: Profile (Name, DOB, Avatar)
- Step 3: Preferences (Language, Timezone, Notifications)
- Validations: Each step has required validations
- Features:
  - Progress bar (33%, 66%, 100%)
  - Back/Next buttons
  - Can't proceed if current step invalid
  - Review all data on final step
  - Edit any step from review page
  - Breadcrumb navigation

**Steps:**

1. Create separate Zod schemas per step
2. Implement step state management
3. Validate current step before next using trigger()
4. Store data from each step
5. Build progress indicator
6. Create review summary page
7. Allow edit from review

---

### Task 22: Form with Live Preview

**Requirements:**

- Fields: Title, Description, Image URL, Button Text, Button Color
- Validations:
  - Title: 5-50 chars
  - Description: 10-200 chars
  - Image URL: valid URL format
  - Button Text: 3-20 chars
  - Button Color: hex color code
- Features:
  - Live preview panel beside form
  - Updates as user types (debounced)
  - Preview shows formatted card/component
  - Toggle preview on mobile
  - Copy preview HTML button

**Steps:**

1. Create Zod schema
2. Watch all fields for live updates
3. Debounce watch updates (300ms)
4. Create preview component
5. Apply styles from form values
6. Add responsive preview toggle
7. Generate and copy HTML

---

### Task 23: Nested Form Arrays

**Requirements:**

- Fields: Multiple addresses, each address has multiple phone numbers
- Structure:
  - Addresses (array)
    - Address Line 1, City, State, Zip
    - Phones (nested array)
      - Phone Number, Type
- Validations:
  - At least 1 address required
  - Each address: at least 1 phone
  - Max 3 addresses, max 3 phones per address
- Features:
  - Add/remove addresses
  - Add/remove phones within each address
  - Collapse/expand each address
  - Move address up/down

**Steps:**

1. Create nested Zod schema with arrays
2. Use nested useFieldArray hooks
3. Implement add/remove for both levels
4. Add collapse/expand UI
5. Implement reordering
6. Show nested validation errors correctly

---

### Task 24: Custom Input Component Integration

**Requirements:**

- Create custom components:
  - CustomInput (with icon, label, error)
  - CustomSelect (searchable dropdown)
  - CustomDatePicker (calendar)
  - CustomFileUpload (drag & drop)
- Fields: Use all custom components in one form
- Validations: Standard validation for each field type
- Features:
  - Full react-hook-form integration using Controller
  - All components accessible
  - Consistent styling
  - Error states
  - Disabled states
  - Loading states

**Steps:**

1. Create custom input components
2. Use Controller for each custom component
3. Pass form errors to components
4. Handle onChange/onBlur correctly
5. Implement ref forwarding
6. Add proper ARIA attributes
7. Test all states (error, disabled, loading)

---

### Task 25: Form with Debounced API Check

**Requirements:**

- Fields: Username, Email, Password
- Validations:
  - Username: check availability via API (mock)
  - Email: check if already registered (mock)
  - Password: standard validation
- Features:
  - Debounced API calls (500ms)
  - Loading indicator during check
  - Show available/unavailable status
  - Prevent submit if username taken
  - Cache checked usernames (session)
  - Cancel previous requests

**Steps:**

1. Create Zod schema
2. Implement debounced validation
3. Mock API check function
4. Show loading spinner during check
5. Display availability status with icons
6. Cancel pending requests on new input
7. Cache results in state/sessionStorage

---

### Task 26: Dependent Dropdowns

**Requirements:**

- Fields: Country → State/Province → City (3 level cascade)
- Validations:
  - All three required
  - Options load based on parent selection
- Features:
  - Reset child dropdowns when parent changes
  - Loading state while fetching options
  - Disabled state for dependent dropdowns
  - Search within dropdowns
  - Remember selections if available in new parent

**Steps:**

1. Create Zod schema
2. Watch parent dropdown changes
3. Fetch dependent options (mock data)
4. Reset child values using setValue()
5. Show loading/disabled states
6. Implement search in dropdowns
7. Validate full chain

---

### Task 27: Rich Text Editor Form

**Requirements:**

- Fields: Title, Content (rich text), Category
- Validations:
  - Title: 5-100 chars
  - Content: min 50 chars (plain text count), max 5000
  - Category: required
- Features:
  - Rich text toolbar (bold, italic, lists, links)
  - Character counter (plain text)
  - Save as draft
  - Preview mode (toggle between edit/preview)
  - Insert image via URL
- Editor: Use Quill, TipTap, or similar

**Steps:**

1. Install rich text editor
2. Integrate with Controller
3. Extract plain text for validation
4. Create character counter
5. Implement preview mode
6. Save/load draft from localStorage
7. Validate editor content

---

### Task 28: File Upload with Progress

**Requirements:**

- Fields: Multiple file upload (images or documents)
- Validations:
  - Max 5 files
  - Each file max 10MB
  - Allowed types: jpg, png, pdf
- Features:
  - Drag & drop zone
  - Upload progress bar per file
  - Preview thumbnails for images
  - Remove individual files
  - Pause/resume upload (mock)
  - Total upload progress

**Steps:**

1. Create Zod schema for file array
2. Implement drag & drop
3. Mock upload with progress
4. Show individual progress bars
5. Generate image previews
6. Calculate total progress
7. Handle remove during upload

---

### Task 29: Form with Field Array (Education History)

**Requirements:**

- Fields: Multiple education entries
  - Institution Name
  - Degree
  - Field of Study
  - Start Date
  - End Date (or "Currently Studying" checkbox)
  - GPA (optional)
- Validations:
  - At least 1 entry required
  - End date must be after start date
  - If "Currently Studying", end date disabled
- Features:
  - Add/remove entries
  - Reorder entries (drag & drop)
  - Duplicate entry option
  - Collapse/expand entries
  - Sort by date automatically

**Steps:**

1. Create Zod schema for array
2. Use useFieldArray
3. Implement add/remove/duplicate
4. Add date validation with conditional logic
5. Implement drag & drop reordering
6. Add collapse/expand UI
7. Sort entries by date

---

### Task 30: Stepper with Validation

**Requirements:**

- Steps: 4 steps (Basic Info, Education, Experience, Review)
- Validations:
  - Each step must be valid to proceed
  - Can go back anytime
  - Can jump to completed steps
- Features:
  - Visual stepper (numbered circles)
  - Completed steps marked with checkmark
  - Current step highlighted
  - Disabled future steps
  - Progress percentage
  - Step status indicators (todo, active, completed, error)

**Steps:**

1. Create separate schemas per step
2. Implement step state
3. Validate before allowing next
4. Track completed steps
5. Allow jumping to completed steps
6. Show step status visually
7. Calculate progress percentage

---

## 🎯 Level 4: Complex Scenarios (Task 31-40)

### Task 31: E-commerce Checkout

**Requirements:**

- Step 1: Cart Review (read-only product list)
- Step 2: Shipping Address (full address form)
- Step 3: Shipping Method (radio selection with prices)
- Step 4: Payment (card or other methods)
- Step 5: Order Review (all details)
- Validations: Each step validated
- Features:
  - Calculate total with shipping
  - Apply coupon code
  - "Same as shipping" checkbox for billing
  - Save address for future
  - Order summary sidebar (always visible)
  - Edit any step from review

**Steps:**

1. Create schemas for each step
2. Implement multi-step navigation
3. Calculate total dynamically
4. Apply coupon with validation
5. Copy shipping to billing
6. Show persistent order summary
7. Allow editing from review page

---

### Task 32: Survey Form

**Requirements:**

- Multiple question types:
  - Multiple choice (radio)
  - Multiple select (checkboxes)
  - Text input (short answer)
  - Textarea (long answer)
  - Rating scale (1-10)
  - Yes/No (boolean)
- Validations:
  - All questions required
  - Conditional questions (if Q2 = "Yes", show Q3)
  - Min/max selections for multi-select
- Features:
  - Question numbering
  - Progress indicator
  - Save progress (localStorage)
  - Resume later
  - Show question count (e.g., "Question 3 of 10")

**Steps:**

1. Create dynamic Zod schema based on questions
2. Implement conditional rendering
3. Track answered questions
4. Calculate progress percentage
5. Save to localStorage periodically
6. Load previous answers on mount
7. Generate summary before submit

---

### Task 33: Form with Draft Save

**Requirements:**

- Fields: Article form (Title, Subtitle, Content, Tags, Featured Image, Status)
- Validations:
  - Published: all fields required
  - Draft: only title required
- Features:
  - Auto-save draft every 2 minutes
  - Manual "Save Draft" button
  - "Publish" button
  - Load draft on page load with notification
  - Discard draft option
  - Show save status (Saved, Saving, Error)
  - Draft timestamp

**Steps:**

1. Create Zod schema with conditional validation
2. Implement auto-save with setInterval
3. Different validation for draft vs publish
4. Save to localStorage with timestamp
5. Load draft on mount with confirmation
6. Show save status indicator
7. Clear draft after publish

---

### Task 34: Form with Preview Modal

**Requirements:**

- Fields: Blog post form (Title, Content, Author, Tags, Cover Image)
- Validations: Standard validations
- Features:
  - "Preview" button opens modal
  - Modal shows formatted post
  - Can edit from preview modal
  - Close modal returns to form
  - Submit from preview modal
  - Print preview option
  - Share preview (copy link)

**Steps:**

1. Create Zod schema
2. Implement modal component
3. Format data for preview
4. Pass form data to modal
5. Add edit button in modal
6. Allow submit from modal
7. Add print CSS styling

---

### Task 35: Invoice Generator Form

**Requirements:**

- Fields:
  - Client info (Name, Email, Address)
  - Invoice details (Number, Date, Due Date)
  - Line Items (add/remove rows)
    - Description, Quantity, Rate, Amount (calculated)
  - Tax rate (percentage)
  - Discount (percentage or fixed)
  - Notes
- Validations:
  - All client fields required
  - At least 1 line item
  - Quantity and rate must be positive
- Features:
  - Calculate amount per line (qty × rate)
  - Calculate subtotal
  - Apply tax and discount
  - Show grand total
  - Generate PDF invoice
  - Save invoice (localStorage)
  - Invoice preview

**Steps:**

1. Create complex Zod schema
2. Use useFieldArray for line items
3. Watch fields to calculate totals
4. Implement tax/discount calculation
5. Show live total updates
6. Generate preview
7. Mock PDF generation

---

### Task 36: Booking Form

**Requirements:**

- Fields:
  - Service type (dropdown)
  - Date picker (only future dates, no Sundays)
  - Time slots (radio, based on date)
  - Number of guests (1-10)
  - Special requests (textarea)
- Validations:
  - All required except special requests
  - Time slot availability check
- Features:
  - Disable unavailable dates
  - Show available time slots for selected date
  - Calculate price based on guests
  - Show booking summary
  - Confirm booking modal
  - Send confirmation email (mock)

**Steps:**

1. Create Zod schema
2. Implement date picker with restrictions
3. Fetch available slots based on date (mock)
4. Display time slot radio buttons
5. Calculate price dynamically
6. Show booking summary
7. Confirmation modal with details

---

### Task 37: Form with Image Crop

**Requirements:**

- Fields: Profile photo upload, Name, Bio
- Validations:
  - Photo: required, max 5MB
  - Name: 3-50 chars
  - Bio: max 200 chars
- Features:
  - Upload image
  - Open crop modal (react-image-crop or similar)
  - Crop to square or circle
  - Zoom in/out
  - Rotate image
  - Preview cropped image
  - Replace/remove photo
  - Save cropped image as base64

**Steps:**

1. Install image crop library
2. Create Zod schema with file validation
3. Implement file upload
4. Open crop modal on upload
5. Implement crop controls
6. Convert cropped image to base64
7. Show preview and allow replace

---

### Task 38: Quiz Form

**Requirements:**

- 10 multiple choice questions
- Fields:
  - Questions with 4 options each (radio)
  - Time limit per quiz (10 minutes)
- Validations:
  - All questions must be answered
- Features:
  - Countdown timer
  - Auto-submit when time expires
  - Show answered/unanswered count
  - Review answers before submit
  - Calculate score
  - Show results with correct/incorrect
  - Highlight wrong answers
  - Store attempt in localStorage

**Steps:**

1. Create Zod schema for answers array
2. Implement countdown timer
3. Auto-submit at time = 0
4. Track answered questions count
5. Calculate score after submit
6. Show results page with review
7. Highlight correct/incorrect answers

---

### Task 39: Form with Signature Pad

**Requirements:**

- Fields:
  - Agreement text (read-only)
  - Signature canvas
  - Full Name (must match signature concept)
  - Date (auto-filled)
- Validations:
  - Signature: must not be empty
  - Name: required
  - Must check "I agree" checkbox
- Features:
  - Draw signature with mouse/touch
  - Clear signature button
  - Save signature as image
  - Preview signed document
  - Download PDF with signature
  - Timestamp signature

**Steps:**

1. Install signature pad library
2. Create Zod schema with custom signature validation
3. Implement signature canvas
4. Add clear functionality
5. Convert signature to image
6. Validate signature not empty
7. Generate preview with signature

---

### Task 40: Recipe Form

**Requirements:**

- Fields:
  - Recipe Name
  - Description
  - Prep Time, Cook Time (in minutes)
  - Servings (number)
  - Ingredients (array)
    - Quantity, Unit, Ingredient Name
  - Instructions (array of steps)
  - Recipe Image
  - Difficulty (Easy/Medium/Hard)
  - Tags (multi-select)
- Validations:
  - Name: 5-100 chars
  - At least 2 ingredients
  - At least 2 instructions
  - Times must be positive
- Features:
  - Add/remove/reorder ingredients
  - Add/remove/reorder instructions
  - Calculate total time (prep + cook)
  - Adjust servings (recalculate quantities)
  - Print recipe option
  - Save as draft

**Steps:**

1. Create complex Zod schema
2. Use multiple useFieldArray hooks
3. Implement add/remove/reorder for arrays
4. Calculate total time
5. Implement serving size adjustment
6. Scale ingredient quantities
7. Add print styling

---

## 🎯 Level 5: Professional Level (Task 41-50)

### Task 41: Multi-tenant Form

**Requirements:**

- User roles: Admin, Manager, User
- Fields vary by role:
  - Admin: All fields accessible, can assign roles
  - Manager: Limited fields, can't change sensitive data
  - User: Basic fields only, read-only for some
- Example fields: Name, Email, Department, Salary, Role, Permissions
- Validations:
  - Different rules per role
  - Admin: can set any salary
  - Manager: salary max $100k
  - User: salary field hidden
- Features:
  - Role-based field visibility
  - Role-based validation rules
  - Dynamic Zod schema based on role
  - Different submit actions per role
  - Audit log (who changed what)
  - Permission checks before submit

**Steps:**

1. Create role-based Zod schema factory
2. Get user role from context/props
3. Conditionally render fields by role
4. Apply different validation rules
5. Implement permission checks
6. Log changes with user info
7. Show appropriate success messages

---

### Task 42: Form with Undo/Redo

**Requirements:**

- Fields: Text editor form (Title, Content, Tags)
- Validations: Standard validations
- Features:
  - Track all form changes in history
  - Undo button (Ctrl+Z)
  - Redo button (Ctrl+Y)
  - Show history stack
  - Max 50 history states
  - Clear history option
  - Visual indicator of current position
  - Can't undo beyond initial state
  - Can't redo beyond latest state

**Steps:**

1. Create Zod schema
2. Implement history state management
3. Track every form change
4. Implement undo logic (go back in history)
5. Implement redo logic (go forward)
6. Add keyboard shortcuts
7. Limit history to 50 states
8. Show current position indicator

---

### Task 43: Form Builder Form

**Requirements:**

- Build a dynamic form creator
- Fields:
  - Form title
  - Add/remove form fields
  - Each field has: Label, Type (text/email/number/select/checkbox), Required, Placeholder
  - For select: add options
  - Reorder fields (drag & drop)
- Validations:
  - Form title required
  - At least 1 field required
  - Each field must have label
- Features:
  - Live preview of created form
  - Test the created form
  - Export form as JSON
  - Import form from JSON
  - Save form template
  - Generate Zod schema code
  - Generate form component code

**Steps:**

1. Create schema for form builder structure
2. Use useFieldArray for fields
3. Implement field type selector
4. Add options for select fields (nested array)
5. Implement drag & drop reordering
6. Create preview component
7. Generate Zod schema from config
8. Export/import JSON functionality

---

### Task 44: Spreadsheet-like Form

**Requirements:**

- Create editable table/grid
- Columns: Name, Email, Phone, Department, Salary, Status
- Features:
  - Add/remove rows
  - Inline editing (click cell to edit)
  - Tab to next cell
  - Enter to move down
  - Copy/paste from Excel (TSV format)
  - Validate on cell blur
  - Show validation errors per cell
  - Bulk operations (delete selected rows)
  - Select multiple rows (checkboxes)
  - Sort by column
  - Filter rows
  - Export to CSV

**Steps:**

1. Create Zod schema for row array
2. Implement table with editable cells
3. Handle keyboard navigation
4. Validate individual cells
5. Show cell-level errors
6. Implement paste from clipboard
7. Add sorting and filtering
8. Export data to CSV

---

### Task 45: Form with Server Validation

**Requirements:**

- Fields: Username, Email, Password
- Validations:
  - Client-side: Zod validation (format, length)
  - Server-side: Check uniqueness, business rules
- Features:
  - Submit form to API (mock)
  - Merge server errors with client errors
  - Show server errors in appropriate fields
  - Global error message for non-field errors
  - Retry failed submission
  - Loading state during API call
  - Handle network errors
  - Show field-specific server errors

**Steps:**

1. Create Zod schema for client validation
2. Implement form submission to API
3. Mock API with server-side errors
4. Parse server error response
5. Map errors to form fields using setError()
6. Display server errors alongside client errors
7. Handle global/non-field errors
8. Add retry mechanism

---

### Task 46: Wizard with Route Persistence

**Requirements:**

- Multi-step form with URL routing
- Steps:
  - /form/step-1 (Account)
  - /form/step-2 (Profile)
  - /form/step-3 (Preferences)
  - /form/review (Summary)
- Validations: Each step validated
- Features:
  - Each step has unique URL
  - Can refresh and stay on same step
  - Browser back/forward works
  - Data persists across page refresh (sessionStorage)
  - Direct URL access redirects if previous steps incomplete
  - Breadcrumb with clickable links
  - URL query params for step data

**Steps:**

1. Setup React Router
2. Create route for each step
3. Store form data in sessionStorage
4. Load data on mount
5. Implement navigation with router
6. Validate before route change
7. Redirect if accessing invalid step
8. Sync URL with form state

---

### Task 47: Form with Optimistic Updates

**Requirements:**

- Fields: Post editor (Title, Content, Tags, Published status)
- Validations: Standard validations
- Features:
  - Show success immediately (optimistic UI)
  - Update UI before API response
  - If API fails, revert changes and show error
  - Show subtle loading indicator
  - Queue multiple updates
  - Handle conflicts (if data changed on server)
  - Show sync status (synced, syncing, error)
  - Retry failed updates automatically

**Steps:**

1. Create Zod schema
2. Implement optimistic state update
3. Show success UI immediately
4. Make API call in background
5. Revert on API failure
6. Show sync status indicator
7. Implement retry logic
8. Handle conflict resolution

---

### Task 48: Multi-language Form

**Requirements:**

- Fields: Standard form (Name, Email, Message, Subject)
- Languages: English, Bengali, Spanish
- Validations: Same rules, different error messages
- Features:
  - Language selector dropdown
  - All labels in selected language
  - All error messages in selected language
  - All placeholders in selected language
  - Validation messages from Zod in selected language
  - Remember language preference (localStorage)
  - RTL support for applicable languages
  - Date/number formatting per locale

**Steps:**

1. Setup i18n library (react-i18next or similar)
2. Create translation files per language
3. Translate all labels/placeholders
4. Create custom error messages per language
5. Override Zod error messages
6. Implement language switcher
7. Store preference in localStorage
8. Handle RTL layout

---

### Task 49: Form with A/B Testing

**Requirements:**

- Create 2 form variants:
  - Variant A: Traditional vertical layout
  - Variant B: Modern card-based layout
- Fields: Same fields, different UI
- Validations: Identical
- Features:
  - Randomly assign user to variant
  - Track variant assignment (sessionStorage)
  - Track form interactions:
    - Time spent on form
    - Fields with errors
    - Submission success/failure
    - Abandonment rate
  - Send analytics to console
  - Show variant identifier in dev mode
  - A/B test results dashboard (mock data)

**Steps:**

1. Create both form layouts
2. Randomly assign variant on mount
3. Store assignment in sessionStorage
4. Track form events (focus, blur, error, submit)
5. Calculate time spent
6. Log analytics data
7. Create results visualization component
8. Compare conversion rates

---

### Task 50: Complete CRM Form

**Requirements:**

- Comprehensive lead management form combining all concepts:
  - Multi-step wizard with routes
  - Step 1: Lead Info (name, email, phone, company)
  - Step 2: Address (full address with country cascade)
  - Step 3: Communication Preferences (multi-select, frequency)
  - Step 4: Notes & Documents (rich text, file upload)
  - Step 5: Task Assignment (assign to user, due date, priority)
  - Step 6: Review & Submit
- Validations:
  - All fields validated per step
  - Server-side validation on submit
  - Duplicate lead check
- Features:
  - Auto-save drafts every 30 seconds
  - Role-based field access
  - Image upload with crop for company logo
  - File upload for documents
  - Signature for agreement
  - Email verification (send code, verify)
  - Conditional fields based on lead type
  - Lead scoring calculation (preview)
  - Activity timeline
  - Export lead as PDF
  - Send welcome email option
  - Schedule follow-up task
  - Add to mailing list option
  - Integration webhooks (mock)

**Steps:**

1. Setup routing for all steps
2. Create comprehensive Zod schemas
3. Implement auto-save with sessionStorage
4. Add role-based permissions
5. Integrate all custom components:
   - Image crop for logo
   - File upload for documents
   - Rich text editor for notes
   - Signature pad for agreement
   - Date picker for scheduling
6. Implement lead scoring logic
7. Calculate score based on fields
8. Create activity timeline
9. Add email verification flow
10. Mock server validation
11. Generate PDF summary
12. Show review with all data
13. Allow editing from review
14. Handle final submission
15. Show success with next actions

---

## 🎓 Learning Outcomes

এই 50টা task complete করলে তুমি master করবে:

### React Hook Form Concepts:

- `useForm` with all options
- `register` vs `Controller`
- `useFieldArray` for dynamic fields
- `watch` for live updates
- `trigger` for manual validation
- `setValue`, `getValues`, `reset`
- `formState` (errors, isDirty, isValid, isSubmitting)
- Form modes (onChange, onBlur, onSubmit, onTouched, all)
- `setError` for custom errors
- `clearErrors` for clearing errors

### Zod Validation Mastery:

- Basic types (string, number, boolean, date)
- String validations (email, url, min, max, regex)
- Number validations (min, max, int, positive)
- Array validations (min, max, length, nonempty)
- Object validations and nested schemas
- Optional and nullable fields
- Default values
- `.refine()` for custom validation
- `.superRefine()` for complex logic
- `.transform()` for data transformation
- `.pipe()` for chaining transformations
- Discriminated unions
- Conditional validation
- Error messages customization
- Zod + TypeScript integration

### Advanced Patterns:

- Multi-step forms with state management
- Conditional field rendering
- Dynamic field arrays (nested)
- File upload handling
- Image preview and cropping
- Auto-save and draft management
- Optimistic updates
- Server-side validation integration
- Route-based wizards
- Debounced validation
- Async validation
- Form builder/generator
- A/B testing implementation
- Internationalization
- Role-based forms
- Undo/redo functionality

### Integration Skills:

- Custom component integration (Controller)
- UI library components (Shadcn, DaisyUI)
- Rich text editors
- Date pickers
- File uploaders
- Signature pads
- Drag & drop
- Modal/dialog integration
- Toast notifications
- Loading states
- Error boundaries

---

## 📋 Completion Checklist

প্রতিটা task শেষ করার পর check করো:

- [ ] Zod schema properly defined
- [ ] All validations working
- [ ] Error messages displaying correctly
- [ ] Form submits successfully
- [ ] Loading states implemented
- [ ] Edge cases handled
- [ ] Accessible (keyboard navigation, screen readers)
- [ ] Responsive design
- [ ] Clean code and proper naming
- [ ] TypeScript types (if using TS)

---

## 🚀 Pro Tips:

1. **Start simple**: Task 1-10 তে ভালো করে fundamentals clear করো
2. **Build incrementally**: একটা feature এ আগে, তারপর পরেরটা
3. **Reuse components**: Custom components বানাও যেগুলো reuse করতে পারবে
4. **Debug smartly**: React DevTools + Form DevTools use করো
5. **Read docs**: React Hook Form এবং Zod এর official docs পড়ো
6. **Practice daily**: প্রতিদিন minimum 1টা task করো
7. **Build portfolio**: ভালো forms গুলো GitHub এ রাখো
8. **Ask questions**: আটকে গেলে community তে জিজ্ঞাসা করো

---

## 🎯 Next Steps:

1. Task 1 দিয়ে শুরু করো
2. প্রতিটা task এর requirement ভালো করে পড়ো
3. Planning করো কিভাবে implement করবে
4. Code করো step by step
5. Test করো thoroughly
6. Refactor করো if needed
7. পরের task এ যাও

**All the best! তুমি পারবে! 💪**
