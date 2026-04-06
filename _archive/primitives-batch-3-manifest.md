# Batch 3: Input Components — Component Manifest

**Source:** Figma HB V2 App Components (`mN0VlXdyPJ8XLn5BOotiGm`)  
**Extracted:** 2026-04-05  
**Version:** Homebase App v2.0.0  
**File:** `primitives-batch-3-components.jsx`

---

## Component Inventory

### 1. NumericStepper
- **Figma Node:** `21650-2962`
- **Export:** `NumericStepper`
- **Type:** Controlled input component
- **States:** Idle, Active Input, Error, Disabled
- **Sub-components:** Minus button, Value field, Plus button (assembled as single component)
- **Props:** `state`, `value`, `min`, `max`, `showValidation`, `validationText`, `onChange`
- **Dimensions:** 144px total width (48px + 48px + 48px), 32px height
- **Interactive Logic:**
  - Minus disabled when `value <= min`
  - Plus disabled when `value >= max`
  - Both disabled when `state = "Disabled"`
  - Requires `onChange` to update value
- **Notes:** Validation text color changes to error red when `state = "Error"`

---

### 2. SearchInput
- **Figma Node:** `22048-24850`
- **Export:** `SearchInput`
- **Type:** Controlled search field
- **States:** Idle, Active
- **Sub-components:** Background, Cursor (rendered conditionally)
- **Props:** `state`, `hasUserInput`, `placeholder`, `userInput`, `showDismiss`, `showCamera`, `showCursor`, `onDismiss`, `onSubmit`
- **Dimensions:** 320px width (default), 40px height, 50px border radius (pill)
- **Icon Behavior:**
  - Idle + no input → Search icon (left) + Camera icon (right)
  - Idle + with input → Search icon (left) + Camera icon (right)
  - Active + no input → Search icon (left) + blinking cursor
  - Active + with input → Search icon (left) + cursor after text + Dismiss icon (right)
- **Notes:** Cursor blinks using CSS keyframe animation (`@keyframes blink`)

---

### 3. SingleSelect
- **Figma Node:** `21282-1652`
- **Export:** `SingleSelect`
- **Type:** Radio button (controlled)
- **States:** Idle, Active, Disabled
- **Props:** `state`, `selected`, `onChange`
- **Dimensions:** 20 × 20px control, 48 × 48px tap target, 100px border radius (circle)
- **Interactive Logic:**
  - Active state shows 20% opacity overlay on full 48px tap target
  - Inner dot (10px) appears only when selected
- **Notes:** iOS/Android platform agnostic

---

### 4. MultiSelect
- **Figma Node:** `21343-2052`
- **Export:** `MultiSelect`
- **Type:** Checkbox (controlled)
- **States:** Idle, Active, Disabled
- **Status:** Selected, Unselected, Indeterminate
- **Props:** `state`, `status`, `onChange`
- **Dimensions:** 20 × 20px control, 48 × 48px tap target, 2px border radius
- **Interactive Logic:**
  - Checkmark icon (24px) overflows 20px box for visual balance
  - Indeterminate status uses minus icon (horizontal bar)
  - Active state shows 20% opacity overlay on full 48px tap target
- **Notes:** iOS variant (checkmark icon). Android variant (horizontal bar for indeterminate) not implemented.

---

### 5. Selectable
- **Figma Node:** `34364-1359`
- **Export:** `Selectable`
- **Type:** Compound control (checkbox or radio + content slot)
- **States:** Idle, Active, Disabled
- **Element:** Checkbox, Radio
- **Props:** `element`, `state`, `selected`, `bordered`, `available`, `label`, `description`, `onChange`
- **Dimensions:** 16px padding (all sides), 16px gap (control to content), 4px border radius
- **Interactive Logic:**
  - Bordered variant shows purple border (`#7B189F`) when selected
  - Unavailable state: 50% opacity, not-allowed cursor
  - Composes `SingleSelect` or `MultiSelect` with text content
- **Notes:** Description text is optional

---

### 6. TextInput
- **Figma Node:** `21308-21777`
- **Export:** `TextInput`
- **Type:** Controlled text field (underline style)
- **States:** Idle, Active, Error, Disabled
- **Variation:** Regular, Display
- **Props:** `state`, `variation`, `hasUserValue`, `label`, `userValue`, `helperText`, `charCount`, `showHelper`, `showCharCount`, `showClear`, `showIcon`, `onClear`, `onChange`
- **Dimensions:** 300px width (default), 1px divider height
- **Interactive Logic:**
  - **Regular variation:** Label floats above value when filled (top padding: 20px → 4px)
  - **Display variation:** Label hidden when value present, always 20px top padding
  - Divider color changes based on state: Idle (`#4D4A4F`) → Active (`#5C1277`) → Error (`#9B1000`) → Disabled (`#93939A`)
  - Helper text turns red in error state
- **Icons:** Clear icon (dismiss) and right icon (view) are optional
- **Notes:** Controlled component; parent manages `userValue` state

---

### 7. Pill
- **Figma Node:** `22181-9384`
- **Export:** `Pill`
- **Type:** Filter chip / toggle pill (controlled)
- **States:** Idle, Active, Disabled
- **Variation:** Single Select, Multiselect
- **Props:** `state`, `selected`, `variation`, `label`, `onChange`
- **Dimensions:** 28px content height, 10px vertical padding, 8px horizontal padding (unselected), 50px border radius (pill)
- **Interactive Logic:**
  - **Single Select:** No icon, toggles purple fill when selected
  - **Multiselect:** Shows check icon when selected, left padding = 0
  - Active state: 20% opacity overlay on top of background
- **Notes:** Controlled component; requires `onChange` handler

---

## Shared Resources

### Tokens
All components share a unified token object:
```javascript
const tokens = {
  color: { brand, negative, label, background, border, surface },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 8, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};
```

### Inlined Icons
Seven icons are embedded in the file:
- `decrease` — Minus icon (horizontal line)
- `increase` — Plus icon (horizontal + vertical lines)
- `search` — Magnifying glass
- `dismiss` — X icon (two diagonal lines)
- `check` — Checkmark
- `chevronDown` — Down-facing chevron
- `camera` — Camera icon
- `view` — Eye icon

Icon helper component:
```javascript
function HBIcon({ name, color, size, strokeWidth })
```

---

## Component Specs (COMPONENT_SPEC)

Each component exports a `COMPONENT_SPEC` object containing:
- **figmaNode:** Source Figma node ID
- **version:** Homebase version
- **props:** Prop definitions with types, values, defaults
- **dimensions:** Layout measurements
- **notes:** Implementation details, controlled vs. uncontrolled patterns, interactive states

Access via:
```javascript
import { NumericStepper } from './primitives-batch-3-components.jsx';
console.log(NumericStepper.COMPONENT_SPEC);
```

---

## Controlled vs. Uncontrolled

**All input components in Batch 3 are controlled components:**
- `NumericStepper` → requires `onChange(value)` to update value
- `SearchInput` → parent manages `userInput` state
- `SingleSelect` → requires `onChange(selected)` to toggle
- `MultiSelect` → requires `onChange(status)` to toggle
- `Selectable` → requires `onChange(selected)` to toggle
- `TextInput` → parent manages `userValue` state
- `Pill` → requires `onChange(selected)` to toggle

**Pattern:**
```javascript
const [value, setValue] = useState(1);
<NumericStepper value={value} onChange={setValue} />
```

---

## Interactive States Reference

### Focus States
- **NumericStepper:** `Active Input` state shows purple border on value field
- **SearchInput:** `Active` state shows darker border, cursor appears
- **TextInput:** `Active` state shows purple divider

### Error States
- **NumericStepper:** `Error` state shows red border, red validation text
- **TextInput:** `Error` state shows red divider, red helper text

### Disabled States
All components support `Disabled` state:
- Grayed out colors (`#93939A` text, `#F5F5F5` backgrounds)
- `not-allowed` cursor
- Interactive elements become non-functional

### Active Press States
- **SingleSelect, MultiSelect, Pill:** 20% opacity overlay (`#211E22`) on full tap target
- **Selectable:** Inherits from composed SingleSelect/MultiSelect

---

## Usage Examples

### NumericStepper (Controlled)
```javascript
const [quantity, setQuantity] = useState(1);
<NumericStepper
  value={quantity}
  min={1}
  max={10}
  onChange={setQuantity}
  state="Idle"
  showValidation={true}
  validationText="Select quantity"
/>
```

### SearchInput (Controlled)
```javascript
const [query, setQuery] = useState("");
const [isActive, setIsActive] = useState(false);
<SearchInput
  state={isActive ? "Active" : "Idle"}
  hasUserInput={query.length > 0}
  userInput={query}
  placeholder="Search Wayfair"
  onDismiss={() => setQuery("")}
  onSubmit={(value) => performSearch(value)}
/>
```

### SingleSelect (Radio, Controlled)
```javascript
const [selected, setSelected] = useState(false);
<SingleSelect
  state="Idle"
  selected={selected}
  onChange={setSelected}
/>
```

### MultiSelect (Checkbox, Controlled)
```javascript
const [status, setStatus] = useState("Unselected");
<MultiSelect
  state="Idle"
  status={status}
  onChange={setStatus}
/>
```

### Selectable (Compound, Controlled)
```javascript
const [selected, setSelected] = useState(false);
<Selectable
  element="Checkbox"
  state="Idle"
  selected={selected}
  bordered={true}
  label="Free shipping"
  description="Arrives in 5-7 business days"
  onChange={setSelected}
/>
```

### TextInput (Controlled)
```javascript
const [value, setValue] = useState("");
const [charCount, setCharCount] = useState(0);
<TextInput
  state="Idle"
  variation="Regular"
  hasUserValue={value.length > 0}
  userValue={value}
  label="Email address"
  helperText="We'll never share your email"
  charCount={`${charCount}/250`}
  onClear={() => setValue("")}
  onChange={(newValue) => {
    setValue(newValue);
    setCharCount(newValue.length);
  }}
/>
```

### Pill (Filter Chip, Controlled)
```javascript
const [selected, setSelected] = useState(false);
<Pill
  state="Idle"
  selected={selected}
  variation="Multiselect"
  label="On Sale"
  onChange={setSelected}
/>
```

---

## Implementation Notes

1. **Font Loading:** Poppins loaded from Google Fonts (Sofia Pro fallback). Font link injected on module load.

2. **Icons:** All icons inlined as path data. `HBIcon` component renders SVG with configurable color, size, strokeWidth.

3. **Cursor Animation:** SearchInput cursor uses CSS keyframe animation:
   ```css
   @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
   ```

4. **Button Semantics:** Interactive components (`SingleSelect`, `MultiSelect`, `Pill`) render as `<button>` elements with proper ARIA attributes (`aria-checked`, `aria-pressed`, `role`).

5. **Accessibility:**
   - Radio buttons: `role="radio"`, `aria-checked={selected}`
   - Checkboxes: `role="checkbox"`, `aria-checked={isIndeterminate ? "mixed" : isSelected}`
   - Buttons: `aria-label` for icon-only actions (Increase, Decrease, Clear)

6. **Layout:** All components use inline styles for portability. No external CSS dependencies.

7. **State Management:** All components are **controlled**. Parent must manage state and provide `onChange` handlers.

---

## File Structure

```
primitives-batch-3-components.jsx
├─ Font loading (Google Fonts Poppins)
├─ Shared tokens object
├─ Inlined icons (ICON_PATHS + HBIcon component)
├─ NumericStepper + COMPONENT_SPEC
├─ SearchInput + COMPONENT_SPEC
├─ SingleSelect + COMPONENT_SPEC
├─ MultiSelect + COMPONENT_SPEC
├─ Selectable + COMPONENT_SPEC
├─ TextInput + COMPONENT_SPEC
├─ Pill + COMPONENT_SPEC
└─ Export tokens
```

---

## Related Files
- **Spec Reference:** `primitives/primitives-batch-3/batch-3-specs.md`
- **Demo Artifact:** `primitives/primitives-batch-3/batch-3-component-library.jsx`
- **Contract:** `component-contract.md`
- **Icon Source:** `handoff-package/homebase-icons.js`

---

## Next Steps

To use these components in a project:

1. **Import:**
   ```javascript
   import { 
     NumericStepper, 
     SearchInput, 
     SingleSelect, 
     MultiSelect, 
     Selectable, 
     TextInput, 
     Pill,
     tokens 
   } from './primitives-batch-3-components.jsx';
   ```

2. **Controlled State:**
   All components require parent state management. Use React `useState` or state management library.

3. **Styling:**
   Components use inline styles. To customize, either:
   - Override via inline `style` prop
   - Wrap in styled container
   - Fork component and modify token values

4. **Icons:**
   Icons are inlined. To add more icons:
   - Add path data to `ICON_PATHS` object
   - Use same format: `{ d: "...", stroke: true }`

5. **Accessibility:**
   Components include basic ARIA attributes. For production:
   - Add proper labels
   - Test with screen readers
   - Ensure keyboard navigation works

---

**Component Count:** 7 components  
**Icon Count:** 7 icons  
**Token Categories:** 4 (color, spacing, radius, font)  
**Lines of Code:** ~900 (excluding demo scaffolding)
