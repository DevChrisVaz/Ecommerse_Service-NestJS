# Barcode Scanner Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-SEARCH-003
- **Primary Use Case(s)**: UC-002 (Search Products)
- **Business Requirements**: BR-PC-003
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public (requires camera permission)

## Screen Purpose
Scan product barcodes using device camera to quickly find products, add to cart, or compare prices. Support various barcode formats (UPC, EAN, QR codes).

## User Stories
- As a shopper, I want to scan barcodes so that I can quickly find products
- As a customer, I want to scan to compare prices so that I know if the app has better deals
- As a B2B user, I want to scan for bulk ordering so that I can efficiently add items

## Screen Layout Structure

### Full-Screen Camera View
- Live camera preview (full screen)
- Scan frame overlay (centered rectangle)
- Instruction text: "Point camera at barcode"
- Flashlight toggle (top right)
- Close/Cancel button (top left)
- Manual entry link (bottom)
- Recently scanned items (bottom, collapsed)

### Scan Success Overlay
- Product preview card
- Product image, name, price
- "Add to Cart" button
- "View Details" button
- "Scan Another" button

## Components Hierarchy
```
BarcodeScannerScreen
├── Camera Preview (full screen)
├── Scan Overlay
│   ├── Scan Frame
│   ├── Instruction Text
│   └── Scanning Animation
├── Controls
│   ├── Close Button
│   ├── Flashlight Toggle
│   └── Manual Entry Link
├── Scan Success Card (conditional)
│   ├── Product Image
│   ├── Product Info
│   ├── Add to Cart Button
│   ├── View Details Button
│   └── Scan Another Button
└── Recent Scans (collapsible)
```

## Screen States

### Camera Active
- Live camera feed
- Scan frame visible
- Auto-focus and auto-scan
- Flashlight off by default

### Scanning
- Scan frame animates
- "Scanning..." message
- Processing indicator

### Success
- Scan beep/haptic
- Product card slides up
- Camera paused
- Success checkmark

### Error - Not Found
- "Product not found" message
- Manual entry suggestion
- "Try Again" button
- Option to report missing product

### Error - Camera
- "Camera access required" message
- Settings link
- Manual entry fallback

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Close Button | Icon Button | Tap | Exit scanner, return to previous |
| Flashlight Toggle | Icon Button | Tap | Turn flashlight on/off |
| Manual Entry Link | Link | Tap | Open manual barcode entry modal |
| Add to Cart | Button | Tap | Add product to cart, show toast |
| View Details | Button | Tap | Navigate to Product Detail |
| Scan Another | Button | Tap | Dismiss card, resume scanning |
| Recent Scans | Collapsible | Tap | Expand to show recent scans |
| Recent Item | List Item | Tap | Navigate to Product Detail |

## Data Requirements

### Data to Display
- Camera preview
- Barcode detection zone
- Product information (after scan)
- Recently scanned products

### Data to Collect
- Scanned barcodes (UPC, EAN, QR)
- Scan success/failure rate
- Time to scan
- Products added from scan
- Manual entries
- Missing product reports

### Data Validation Rules
- Valid barcode formats
- Product exists in catalog
- Camera permission granted
- Adequate lighting warning

## Navigation

### Entry Points
- Barcode icon from Search Screen
- Barcode icon from product lists
- Quick action from Home (B2B)
- 3D Touch/Long press app icon

### Exit Points
- Close → Previous screen
- View Details → Product Detail
- Add to Cart (with continue) → Stay on scanner
- Camera denied → Request permission or manual entry

## Responsive Behavior

### Mobile (All Sizes)
- Full-screen camera
- Scan frame scales to screen
- Portrait orientation preferred
- Landscape supported

## Platform-Specific Considerations

### Mobile App Specific
- **Camera Access**: Request permission on first use
- **Flashlight**: Control device LED flash
- **Haptic Feedback**: Vibrate on successful scan
- **Sound**: Beep on scan (optional, respects mute)
- **Auto-Focus**: Continuous autofocus on barcode region
- **Image Recognition**: Use ML Kit or native APIs
- **Barcode Formats**: UPC-A, UPC-E, EAN-8, EAN-13, Code 39, Code 128, QR Code
- **Performance**: Real-time processing at 30fps
- **Battery**: Warn if extended use

## Accessibility Requirements
- VoiceOver: "Barcode scanner. Point camera at product barcode"
- Alternative: Manual barcode entry
- High contrast scan frame
- Clear instructions
- Camera vibration feedback for blind users

## Performance Considerations
- Real-time barcode detection (< 1 second)
- Minimal battery drain
- Efficient image processing
- Cache recent scan results
- Optimize camera resolution

## Related Screens
- [Search Screen](Screen-Search.md)
- [Product Detail Screen](Screen-Product-Detail.md)
- [Shopping Cart Screen](Screen-Shopping-Cart.md)

## Design Notes
- Auto-scan as soon as barcode detected
- Clear scan frame guides user
- Recent scans for quick reorder (B2B)
- Manual entry fallback for damaged barcodes
- Report missing products to help expand catalog
- Scan history for traceability
- Multiple barcode scan for bulk add (B2B feature)

## Wireframe Reference
- Mobile App Wireframes, Section 4.3: Barcode Scanner
- Camera Integration Patterns
