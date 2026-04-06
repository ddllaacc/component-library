# Batch 3: Input Components — Exact Specs

Extracted from Figma HB V2 App Components (file: `mN0VlXdyPJ8XLn5BOotiGm`).
Font: Sofia Pro primary, Poppins fallback.

---

## 1. Numeric Stepper

**Figma Nodes:** `21650-2962` (composed), `44362-357` (minus button), `44362-1128` (value field), `44362-1110` (plus button)
**Version:** Homebase App v2.0.0

### Props
| Prop | Type | Values |
|---|---|---|
| `state` | enum | Idle, Active Input, Error, Disabled |
| `value` | enum | No Minimum or Maximum, Minimum, Maximum, N/A |
| `showValidationText` | bool | true/false |
| `validationText` | string | — |

### Dimensions
| Property | Value |
|---|---|
| Minus/Plus Button Width | 48px |
| Minus/Plus Button Height | 32px |
| Value Field Width | 48px |
| Value Field Height | 32px |
| Total Width (assembled) | 144px |
| Border Radius (minus) | 50px 0 0 50px |
| Border Radius (plus) | 0 50px 50px 0 |
| Border Width | 1.5px |
| Icon Size | 24 x 24px |
| Padding Bottom | 4px |
| Padding Top | 8px |
| Validation Gap | 4px |

### Typography
| Property | Value |
|---|---|
| Value Font | Sofia Pro Regular |
| Value Size | 16px |
| Value Line Height | 24px |
| Validation Font | Sofia Pro Regular |
| Validation Size | 13px |
| Validation Line Height | 19.5px |

### Colors by State
| State | Button BG | Button Border | Value BG | Value Border | Value Text | Validation Text |
|---|---|---|---|---|---|---|
| Idle | #FFFFFF | #777279 | #FFFFFF | #777279 (top/bottom only) | #211E22 | #211E22 |
| Active Input | #FFFFFF | #777279 | #FFFFFF | #5C1277 (all sides) | #211E22 | #211E22 |
| Error | #FFFFFF | #777279 | #FFFFFF | #9B1000 (all sides) | #211E22 | #9B1000 |
| Disabled | #F5F5F5 | #93939A | #F5F5F5 | #93939A (top/bottom only) | #93939A | #93939A |

### Disabled Button Logic
- Minus disabled when value = minimum
- Plus disabled when value = maximum
- Both disabled when state = Disabled

---

## 2. Search Input

**Figma Nodes:** `22048-24850` (composed), `22211-8934` (background), `41221-1509` (cursor)
**Version:** Homebase App v2.0

### Props
| Prop | Type | Values |
|---|---|---|
| `state` | enum | Idle, Active |
| `hasUserInput` | bool | true/false |
| `placeholder` | string | — |
| `userInput` | string | — |
| `dismissIcon` | bool | true/false |
| `hasRightIcon` | bool | true/false |
| `showCursor` | bool | true/false |

### Dimensions
| Property | Value |
|---|---|
| Height | 40px |
| Width | 320px (default, content-stretch) |
| Border Radius | 50px (pill) |
| Border Width | 1px |
| Padding Left | 16px |
| Icon Gap | 8px |
| Icon Size | 24 x 24px |
| Cursor Width | 2px |
| Cursor Height | 18px |
| Cursor Border Radius | 2px |

### Typography
| Property | Value |
|---|---|
| Font | Sofia Pro Regular |
| Size | 16px |
| Line Height | 24px |

### Colors
| Element | Idle | Active |
|---|---|---|
| Background | #FFFFFF | #FFFFFF |
| Border | #4D4A4F | #363438 |
| Placeholder Text | #4D4A4F | #4D4A4F |
| User Input Text | #211E22 | #211E22 |
| Search Icon | #4D4A4F | #4D4A4F |
| Camera Icon | #7B189F | — |
| Dismiss Icon | — | #211E22 |
| Cursor | — | #211E22 |

### Icon Behavior
- **Idle, no input:** Search icon (left) + Camera icon (right)
- **Idle, with input:** Search icon (left) + Camera icon (right)
- **Active, no input:** Search icon (left) + blinking cursor
- **Active, with input:** Search icon (left) + cursor after text + Dismiss icon (right)

---

## 3. Single Select (Radio Button)

**Figma Node:** `21282-1652`
**Version:** Homebase App v1.2.0

### Props
| Prop | Type | Values |
|---|---|---|
| `state` | enum | Idle, Active, Disabled |
| `selected` | bool | true/false |

### Dimensions
| Property | Value |
|---|---|
| Control Size | 20 x 20px |
| Tap Target | 48 x 48px |
| Border Radius | 100px (circle) |
| Border Width | 1.5px |
| Inner Dot Size | 10 x 10px |
| Dot Border Radius | 100px |
| Control Offset | 14px from tap target edge |

### Colors
| State + Selected | Border | Inner Dot | Background |
|---|---|---|---|
| Idle + Selected | #7B189F | #7B189F | transparent |
| Idle + Unselected | #4D4A4F | — | transparent |
| Active + Selected | #5C1277 | #5C1277 | #211E22 @ 20% |
| Active + Unselected | #363438 | — | #211E22 @ 20% |
| Disabled + Selected | #93939A | #93939A | #F5F5F5 |
| Disabled + Unselected | #93939A | — | #F5F5F5 |

### Active Pressable Overlay
- Full 48px circle, `#211E22` at 20% opacity, `border-radius: 100px`

---

## 4. Multi Select (Checkbox)

**Figma Nodes:** `21343-2052` (composed), `34184-923` (base/multi-select)
**Version:** Homebase App v2.0.0
**Platform shown:** iOS (checkmark icon), Android variant also exists

### Props
| Prop | Type | Values |
|---|---|---|
| `state` | enum | Idle, Active, Disabled |
| `status` | enum | Selected, Unselected, Indeterminate |
| `platform` | enum | iOS, Android |

### Dimensions
| Property | Value |
|---|---|
| Control Size | 20 x 20px |
| Tap Target | 48 x 48px |
| Border Radius | 2px |
| Border Width | 1.5px |
| Checkmark Icon | 24 x 24px (overflows box, offset -2px) |
| Indeterminate Bar (Android) | 12 x 2px |

### Colors
| State + Status | Background | Border | Icon Color |
|---|---|---|---|
| Idle + Selected | #7B189F | #7B189F | #FFFFFF |
| Idle + Unselected | transparent | #4D4A4F | — |
| Idle + Indeterminate | #7B189F | #7B189F | #FFFFFF |
| Active + Selected | #7B189F | #7B189F | #FFFFFF |
| Active + Unselected | transparent | #4D4A4F | — |
| Disabled + Selected | #93939A | #93939A | #FFFFFF |
| Disabled + Unselected | #F5F5F5 | #93939A | — |
| Disabled + Indeterminate | #93939A | #93939A | #FFFFFF |

---

## 5. Selectable

**Figma Nodes:** `34364-1359` (composed), `34354-834` (base)
**Version:** Homebase App v1.1.0

### Props
| Prop | Type | Values |
|---|---|---|
| `element` | enum | Checkbox, Radio Button, Checkmark |
| `state` | enum | Idle, Active, Disabled |
| `isSelected` | bool | true/false |
| `isBordered` | bool | true/false |
| `isAvailable` | bool | true/false |
| `resizing` | enum | Hug Content, Fill Content |

### Dimensions
| Property | Value |
|---|---|
| Padding | 16px (all sides) |
| Gap (control to content) | 16px |
| Border Radius | 4px |
| Border Width (bordered) | 1px |

### Typography
| Property | Value |
|---|---|
| Label Font | Sofia Pro Regular, 16px / 24px |
| Description Font | Sofia Pro Regular, 13px / 19.5px |

### Colors
| Element | Idle | Active | Disabled | Unavailable |
|---|---|---|---|---|
| Border (bordered) | #D1D1D6 | #D1D1D6 | #93939A | #93939A |
| Border (selected, bordered) | #7B189F | #7B189F | #93939A | — |
| Background | #FFFFFF | #FFFFFF | #F5F5F5 | #FFFFFF |
| Label Text | #211E22 | #211E22 | #93939A | #211E22 |
| Description Text | #4D4A4F | #4D4A4F | #93939A | #4D4A4F |
| Unavailable | — | — | — | opacity: 0.5 |

---

## 6. Text Input

**Figma Node:** `21308-21777`
**Version:** Homebase App v2.2.0

### Props
| Prop | Type | Values |
|---|---|---|
| `state` | enum | Idle, Active, Error, Disabled |
| `variation` | enum | Regular, Display |
| `lines` | enum | Single, Multi |
| `hasUserValue` | bool | true/false |
| `label` | string | — |
| `userValue` | string | — |
| `helperText` | string | — |
| `characterCounter` | string | — |
| `showHelperText` | bool | true/false |
| `showCharacterCount` | bool | true/false |
| `clearInput` | bool | true/false |
| `showIcon` | bool | true/false |

### Dimensions
| Property | Value |
|---|---|
| Width | 300px (default) |
| Divider Height | 1px |
| Top Padding (empty, Regular) | 20px |
| Top Padding (has value, Regular) | 4px |
| Gap (content to divider) | 4px |
| Icon Size | 24 x 24px |
| Icon Gap | 8px |

### Typography
| Element | Size | Line Height | Weight |
|---|---|---|---|
| Label (empty/placeholder) | 16px | 24px | 400 |
| Label (floated, above value) | 13px | 19.5px | 400 |
| User Value | 16px | 24px | 400 |
| Helper Text | 13px | 19.5px | 400 |
| Character Count | 13px | 19.5px | 400 |

### Colors
| Element | Idle | Active | Error | Disabled |
|---|---|---|---|---|
| Label (floated) | #4D4A4F | #4D4A4F | #9B1000 | #93939A |
| Label (placeholder) | #211E22 | #211E22 | — | #93939A |
| User Value | #211E22 | #211E22 | #211E22 | #93939A |
| Divider | #4D4A4F | #5C1277 | #9B1000 | #93939A |
| Helper Text | #4D4A4F | #4D4A4F | #9B1000 | #93939A |
| Character Count | #4D4A4F | #4D4A4F | #4D4A4F | #93939A |
| Clear Icon | #4D4A4F | #4D4A4F | #4D4A4F | #93939A |
| Swap Icon | #4D4A4F | #4D4A4F | #4D4A4F | #93939A |
| Background | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF |

### Display Variation Differences
- No floating label (label hidden when value present)
- Same divider/helper behavior
- Top padding always 20px

---

## 7. Pill

**Figma Nodes:** `22181-9384` (composed), `31209-930` (base/pill background)
**Version:** Homebase App v2.2.0

### Props
| Prop | Type | Values |
|---|---|---|
| `state` | enum | Idle, Active, Disabled |
| `selected` | bool | true/false |
| `variation` | enum | Single Select, Multiselect |
| `label` | string | — |

### Dimensions
| Property | Value |
|---|---|
| Content Height | 28px |
| Vertical Padding | 10px top + 10px bottom |
| Horizontal Padding | 8px left + 8px right |
| Horizontal Padding (multi, selected) | 0px left (icon flush) + 8px right |
| Border Radius | 50px (pill) |
| Border Width | 1.5px |
| Check Icon (multi, selected) | 24 x 24px |

### Typography
| Property | Value |
|---|---|
| Font | Sofia Pro Regular |
| Size | 16px |
| Line Height | 24px |

### Colors
| State + Selected | Background | Border | Text | Check Icon |
|---|---|---|---|---|
| Idle + Unselected | #FFFFFF | #4D4A4F | #211E22 | — |
| Idle + Selected | #7B189F | #7B189F | #FFFFFF | #FFFFFF |
| Active + Unselected | #D1D1D6 | #363438 | #211E22 | — |
| Active + Selected | #5C1277 | #5C1277 | #FFFFFF | #FFFFFF |
| Disabled + Unselected | #FFFFFF | #F5F5F5 | #93939A | — |
| Disabled + Selected | #F5F5F5 | #F5F5F5 | #93939A | #93939A |

### Active Pressable Overlay
- `#211E22` at 20% opacity over full pill area

### Multiselect Behavior
- Selected state shows checkmark icon before label
- Icon replaces left padding (left padding = 0)
