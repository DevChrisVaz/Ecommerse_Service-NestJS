# Admin Panel Screen Design: Categories Management

## Screen Information
- **Screen Name**: Categories Management
- **Screen ID**: ADMIN-CAT-001
- **Route**: `/admin/categories`
- **Related Use Cases**: UC-001 (Browse Products), UC-002 (Search Products), UC-016 (Manage Products - Admin)
- **Related Business Requirements**: BR-PC-002 (Multiple categorization), BR-NC-001 to BR-NC-003 (Navigation)
- **Access Level**: Admin, Content Manager, Catalog Manager
- **Date Created**: November 19, 2025
- **Version**: 1.0

---

## Purpose and Context

### Primary Purpose
Provide an intuitive interface for creating, organizing, and managing product category hierarchies. Enable drag-and-drop category organization, SEO optimization, and product assignment to facilitate effective product navigation and discovery.

### User Goals
- **Organize Product Catalog**: Create logical category hierarchy
- **Optimize Navigation**: Structure categories for easy browsing
- **Manage Category Content**: Add images, descriptions, and metadata
- **SEO Optimization**: Configure URLs, meta tags, and structured data
- **Assign Products**: Manage product-category relationships
- **Control Visibility**: Show/hide categories and set display rules
- **Reorder Categories**: Drag-and-drop reorganization
- **Multi-Level Hierarchy**: Support unlimited nesting levels

### Business Value
- Improved product discoverability
- Better customer navigation experience
- Enhanced SEO performance
- Reduced cart abandonment through easier product finding
- Consistent catalog organization
- Flexible merchandising control
- Scalable category structure

---

## Layout Structure

### Overall Layout
```
┌─────────────────────────────────────────────────────────────────────┐
│ Topbar (Navigation + User Menu)                                     │
├──────────┬──────────────────────────────────────────────────────────┤
│          │ Categories Management                                    │
│          ├──────────────────────────────────────────────────────────┤
│          │ Metrics Cards Row (3 cards)                              │
│  Sidebar ├──────────────────────────────────────────────────────────┤
│          │ Actions Bar                                              │
│  (260px) │ [+ New Category] [Expand All] [Collapse All] [•••]       │
│          ├──────────────────────────────────────────────────────────┤
│  Fixed   │ ┌──────────────────────┐ ┌─────────────────────────────┐│
│  Left    │ │ Category Tree        │ │ Category Detail Panel       ││
│          │ │ (Left Panel 40%)     │ │ (Right Panel 60%)           ││
│          │ │                      │ │                             ││
│          │ │ 📁 All Categories    │ │ [Selected Category Details] ││
│          │ │ ├─ 📁 Coffee & Beans │ │                             ││
│          │ │ │  ├─ 📁 Whole Bean  │ │ Name: Coffee & Beans        ││
│          │ │ │  ├─ 📁 Ground      │ │ Slug: /coffee-beans         ││
│          │ │ │  └─ 📁 Pods        │ │ Description: ...            ││
│          │ │ ├─ 📁 Equipment      │ │ Image: [Upload]             ││
│          │ │ │  ├─ 📁 Brewers     │ │                             ││
│          │ │ │  └─ 📁 Grinders    │ │ Products: 47 assigned       ││
│          │ │ └─ 📁 Accessories    │ │                             ││
│          │ │                      │ │ [Save] [Delete]             ││
│          │ └──────────────────────┘ └─────────────────────────────┘│
└──────────┴──────────────────────────────────────────────────────────┘
```

### Responsive Behavior
- **Minimum Width**: 1366px (optimized for desktop)
- **Two-Panel Layout**: Resizable divider between tree and detail panel
- **Default Split**: 40% tree, 60% detail
- **Mobile**: Stacked panels (tree above detail)

---

## Metrics Cards

### Metrics Row Layout
```
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ Total            │ │ Active           │ │ Products         │
│ Categories       │ │ Categories       │ │ Categorized      │
│                  │ │                  │ │                  │
│ 45               │ │ 38               │ │ 1,187            │
│ 7 hidden         │ │ 84% visible      │ │ 96% of catalog   │
└──────────────────┘ └──────────────────┘ └──────────────────┘
```

#### Card 1: Total Categories
- **Value**: Total number of categories (all levels)
- **Context**: Number of hidden/inactive categories
- **Color**: Blue
- **Icon**: 📁

#### Card 2: Active Categories
- **Value**: Number of visible/active categories
- **Percentage**: Active / Total
- **Color**: Green
- **Icon**: ✓

#### Card 3: Products Categorized
- **Value**: Number of products assigned to at least one category
- **Percentage**: Categorized products / Total products
- **Color**: Orange
- **Icon**: 📦

---

## Actions Bar

```
┌───────────────────────────────────────────────────────────────────┐
│ [+ New Category] [+ New Subcategory] [Expand All] [Collapse All] │
│ [Import Categories] [Export Structure] [More ▾]                  │
└───────────────────────────────────────────────────────────────────┘
```

**Primary Actions**:
- **+ New Category**: Create top-level category
- **+ New Subcategory**: Create child of selected category
- **Expand All**: Expand all nodes in tree
- **Collapse All**: Collapse all nodes to top level

**Secondary Actions**:
- **Import Categories**: Import category structure from CSV
- **Export Structure**: Export category hierarchy to CSV/JSON
- **More Menu** (dropdown):
  - Rebuild URL Structure
  - Reindex Categories
  - Validate Hierarchy
  - Clear Category Cache
  - View Category Usage Report

---

## Left Panel: Category Tree

### Tree View Layout

```
┌──────────────────────────────────────────┐
│ Categories (45)                [Search] │
├──────────────────────────────────────────┤
│                                          │
│ 📁 All Categories (Root)                │
│ ├─▼ 📁 Coffee & Beans (23 products)     │
│ │   ├─▶ 📁 Whole Bean (15)              │
│ │   ├─▶ 📁 Ground Coffee (5)            │
│ │   └─▶ 📁 Coffee Pods (3)              │
│ ├─▼ 📁 Brewing Equipment (18 products)  │
│ │   ├─▶ 📁 Coffee Makers (8)            │
│ │   │   ├─ 📄 Drip Brewers (4)          │
│ │   │   └─ 📄 Espresso Machines (4)     │
│ │   ├─▶ 📁 Grinders (6)                 │
│ │   └─▶ 📁 French Presses (4)           │
│ ├─▶ 📁 Accessories (12 products)        │
│ ├─▶ 📁 Tea (8 products)                 │
│ └─▶ 👁️‍🗨️ Seasonal (Hidden) (5)            │
│                                          │
│ [+ Add Top-Level Category]               │
└──────────────────────────────────────────┘
```

### Tree Node Components

**Each Tree Node Shows**:
```
├─[▼|▶] [Icon] [Name] ([Product Count]) [Actions •••]
```

**Components**:
1. **Expand/Collapse Icon**:
   - ▶ (Collapsed): Click to expand children
   - ▼ (Expanded): Click to collapse children
   - (No icon): Leaf node with no children

2. **Category Icon**:
   - 📁 (Folder): Has or can have children
   - 📄 (Document): Leaf node, no children
   - 👁️‍🗨️ (Hidden Eye): Category is hidden/inactive

3. **Category Name**:
   - Clickable text
   - Bold if active, gray if hidden
   - Truncated with ellipsis if too long

4. **Product Count**:
   - Number in parentheses
   - Shows direct products only (not including subcategories)
   - Format: `(23 products)` or `(0)`

5. **Actions Menu** (•••):
   - Hover to show
   - Dropdown with category-specific actions

### Tree Interactions

**Drag-and-Drop Reordering**:
- Drag category by name or icon
- Drop to:
  - **Before/After sibling**: Reorder at same level
  - **Into parent**: Make child of another category
- Visual feedback:
  - **Dragging**: Category becomes semi-transparent
  - **Drop Target**: Blue highlight on valid drop targets
  - **Invalid Drop**: Red highlight or "prohibited" cursor
- Constraints:
  - Cannot drag into own descendant
  - Cannot drag root "All Categories"
  - Depth limit: 5 levels (configurable)

**Click Interactions**:
- **Click Name**: Select category (highlights in tree, loads detail panel)
- **Click Expand/Collapse**: Toggle children visibility
- **Hover**: Show quick preview tooltip
- **Right-Click**: Context menu with actions

### Tree Actions Menu (•••)

**Per-Category Actions**:
- Add Subcategory
- Edit Category
- Duplicate Category
- Move Category
- Hide Category / Show Category
- Delete Category
- View on Store (open category page in new tab)
- Copy URL

### Search Categories

**Search Box**:
- Input at top of tree panel
- Real-time filtering (debounced 300ms)
- Search by: Category name, slug, description
- Matching nodes highlighted and auto-expanded
- Non-matching nodes hidden
- Clear button (×) to reset

**Search Behavior**:
```
Search: "espresso"

Results:
├─▼ 📁 Brewing Equipment (collapsed non-matching children)
│   ├─▼ 📁 Coffee Makers
│   │   └─ 📄 Espresso Machines ← Highlighted match
```

---

## Right Panel: Category Detail

### Category Detail Tabs

```
┌─────────────────────────────────────────────────────────────────┐
│ Category: Coffee & Beans                           [Save] [×]  │
├─────────────────────────────────────────────────────────────────┤
│ [General] [Products] [Display] [SEO] [Advanced]                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ [Tab Content Area]                                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Tabs**:
1. **General**: Basic info (name, description, image)
2. **Products**: Assigned products management
3. **Display**: Visibility, order, display rules
4. **SEO**: Meta tags, URLs, structured data
5. **Advanced**: Custom fields, templates, permissions

---

### Tab 1: General

```
┌─────────────────────────────────────────────────────────────────┐
│ General Information                                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Category Name: *                                                │
│ [Coffee & Beans                                              ]  │
│                                                                 │
│ Slug (URL): *                                                   │
│ [coffee-beans                                                ]  │
│ Preview: /categories/coffee-beans                               │
│                                                                 │
│ Parent Category:                                                │
│ [None (Top Level)                                        ▾]     │
│                                                                 │
│ Description:                                                    │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ [Rich Text Editor]                                          ││
│ │                                                             ││
│ │ Explore our selection of premium coffee beans from around  ││
│ │ the world. From light roasts to dark, single-origin to     ││
│ │ blends, we have the perfect coffee for every taste.        ││
│ │                                                             ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ Category Image:                                                 │
│ ┌──────────────────┐                                           │
│ │  [Preview Image] │  [Upload New Image] [Remove]             │
│ │   400x300 px     │                                            │
│ └──────────────────┘                                           │
│ Recommended: 800x600px, JPG or PNG                             │
│                                                                 │
│ Icon (optional):                                                │
│ [☕] [Choose Icon] [Upload Custom]                             │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ ℹ️ Auto-save enabled. Changes saved automatically.          ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│                                   [Delete Category]             │
└─────────────────────────────────────────────────────────────────┘
```

**Fields**:

1. **Category Name**: Required
   - Max 100 characters
   - Used in navigation, breadcrumbs, page titles
   - Validation: Must be unique within same parent

2. **Slug**: Required
   - URL-friendly version of name
   - Auto-generated from name (editable)
   - Validation: Lowercase, alphanumeric + hyphens only
   - Must be unique globally
   - Preview shows full URL path

3. **Parent Category**: Dropdown
   - Select parent to create subcategory
   - "None" = top-level category
   - Cannot select self or own descendants

4. **Description**: Rich text editor
   - Supports: Bold, italic, lists, links
   - Used on category landing page
   - Max 5,000 characters
   - Optional but recommended

5. **Category Image**: Image upload
   - Recommended: 800×600px
   - Max file size: 2MB
   - Formats: JPG, PNG, WebP
   - Used as banner on category page
   - Alt text auto-set to category name (editable)

6. **Icon**: Optional decorative icon
   - Choose from icon library or upload custom
   - Used in navigation menus
   - Max size: 64×64px

**Auto-Save**:
- Changes saved automatically 2 seconds after typing stops
- Visual indicator: "Saving..." → "Saved ✓"
- Manual save button also available

---

### Tab 2: Products

```
┌─────────────────────────────────────────────────────────────────┐
│ Assigned Products (23)                [+ Add Products] [Remove] │
├─────────────────────────────────────────────────────────────────┤
│ Search: [Search assigned products...                         ] │
├─────────────────────────────────────────────────────────────────┤
│☐│ Product             │ SKU         │ Status  │ Featured│ Order│
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Ethiopia    │ COF-ETH-001 │ Active  │ ☑       │  1   │
│ │ Yirgacheffe         │             │         │         │ [↑↓] │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Colombia    │ COF-COL-005 │ Active  │ ☐       │  2   │
│ │ Supreme             │             │         │         │ [↑↓] │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] French      │ COF-FR-010  │ Active  │ ☐       │  3   │
│ │ Roast Blend         │             │         │         │ [↑↓] │
│─────────────────────────────────────────────────────────────────│
│ ...                                                              │
└─────────────────────────────────────────────────────────────────┘
```

**Product Assignment Features**:

#### Add Products
Click "+ Add Products" to open product selector modal:
```
┌─────────────────────────────────────────────────────────────────┐
│ Add Products to Coffee & Beans                         [×]     │
├─────────────────────────────────────────────────────────────────┤
│ Search: [Search products...                                  ] │
│ Filter: [Category ▾] [Status ▾] [In Stock Only ☐]             │
├─────────────────────────────────────────────────────────────────┤
│☐│ Product             │ SKU         │ Status  │ Current Cat.   │
│─────────────────────────────────────────────────────────────────│
│☑│ [Image] Sumatra     │ COF-SUM-020 │ Active  │ None           │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Kenya AA    │ COF-KEN-015 │ Active  │ Coffee & Beans │
│ │                     │             │         │ (already)      │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Guatemala   │ COF-GUA-012 │ Active  │ Specialty      │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│ Selected: 1 product                                             │
│                                         [Cancel] [Add Products] │
└─────────────────────────────────────────────────────────────────┘
```

**Product Selector**:
- Multi-select: Check boxes to select multiple
- Search: Find by name or SKU
- Filters: Category, status, stock availability
- Shows current category assignment
- Prevents duplicate assignment

#### Product Table Columns
1. **Checkbox**: Multi-select for bulk removal
2. **Product**: Thumbnail + name (link to product detail)
3. **SKU**: Product SKU
4. **Status**: Active, Draft, Archived
5. **Featured**: Checkbox to mark as featured
   - Featured products shown prominently on category page
   - Max 6 featured per category (configurable)
6. **Order**: Sort order within category
   - Drag handle [↑↓] to reorder
   - Or click to edit number manually

#### Bulk Actions
- **Remove**: Remove selected products from category
- **Set as Featured**: Mark selected as featured
- **Unset Featured**: Remove featured status
- **Reorder**: Specify custom sort order

**Featured Products**:
- Featured checkbox highlights product in category
- Featured products displayed first/prominently
- Limit: 6 featured products per category
- If limit reached, warning shown

**Sort Order**:
- Manual: Drag-and-drop or enter number
- Auto-sort options:
  - Name (A-Z, Z-A)
  - Price (Low to High, High to Low)
  - Newest First
  - Best Selling
  - Featured First

---

### Tab 3: Display

```
┌─────────────────────────────────────────────────────────────────┐
│ Display Settings                                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Visibility:                                                     │
│ ● Visible (shown in navigation and search)                     │
│ ○ Hidden (not shown but accessible via direct URL)             │
│ ○ Private (requires login to access)                            │
│                                                                 │
│ Display in Navigation:                                          │
│ ☑ Main Menu                                                     │
│ ☑ Footer                                                        │
│ ☐ Mobile Menu                                                   │
│                                                                 │
│ Sort Order: (within parent)                                     │
│ [2                                                    ]          │
│ Lower numbers appear first                                      │
│                                                                 │
│ Category Template:                                              │
│ [Default Category Page                               ▾]         │
│ • Default Category Page                                         │
│ • Grid Layout                                                   │
│ • List Layout                                                   │
│ • Featured Products Showcase                                    │
│                                                                 │
│ Products Per Page:                                              │
│ [24                                                   ]          │
│                                                                 │
│ Default Product Sort:                                           │
│ [Featured First                                       ▾]         │
│ • Featured First                                                │
│ • Name (A-Z)                                                    │
│ • Price (Low to High)                                           │
│ • Price (High to Low)                                           │
│ • Newest First                                                  │
│ • Best Selling                                                  │
│                                                                 │
│ Show in Search Results:                                         │
│ ☑ Include this category in site search                         │
│                                                                 │
│ Scheduled Visibility:                                           │
│ ☐ Schedule category visibility                                 │
│   Show from: [Date/Time]                                        │
│   Hide after: [Date/Time]                                       │
│                                                                 │
│                                                   [Save Settings]│
└─────────────────────────────────────────────────────────────────┘
```

**Display Settings**:

1. **Visibility**: Radio buttons
   - **Visible**: Normal, shown everywhere
   - **Hidden**: Not in menus, but accessible via URL
   - **Private**: Requires login (for B2B, members-only)

2. **Display in Navigation**: Checkboxes
   - Main Menu: Desktop top navigation
   - Footer: Footer sitemap
   - Mobile Menu: Mobile navigation
   - Can enable/disable per location

3. **Sort Order**: Integer
   - Determines order within parent category
   - Lower numbers = higher position
   - Used in menus and category lists

4. **Category Template**: Dropdown
   - Choose page layout for this category
   - Default or custom templates
   - Template determines product grid/list style

5. **Products Per Page**: Integer
   - Number of products shown per page
   - Default: 24
   - Options: 12, 24, 48, 96

6. **Default Product Sort**: Dropdown
   - How products are sorted by default
   - Customers can change on frontend
   - Common: Featured First, Price, Newest

7. **Show in Search Results**: Checkbox
   - Include category in site search
   - Uncheck to exclude from search

8. **Scheduled Visibility**: Date/time range
   - Auto-show/hide category
   - Useful for seasonal categories
   - Examples: "Holiday Gifts" (Nov 1 - Dec 31)

---

### Tab 4: SEO

```
┌─────────────────────────────────────────────────────────────────┐
│ SEO Settings                                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Page Title (Meta Title):                                        │
│ [Coffee & Beans | Premium Coffee - VazTechs Coffee        ]    │
│ 52 characters (Recommended: 50-60)                              │
│                                                                 │
│ Meta Description:                                               │
│ [Explore our selection of premium coffee beans from around    │
│  the world. Single-origin, blends, light to dark roasts.      ] │
│ 145 characters (Recommended: 150-160)                           │
│                                                                 │
│ Focus Keyword:                                                  │
│ [coffee beans                                           ]       │
│                                                                 │
│ URL Slug: *                                                     │
│ [coffee-beans                                           ]       │
│ Full URL: https://vaztechs.com/categories/coffee-beans         │
│ [Copy URL]                                                      │
│                                                                 │
│ Canonical URL:                                                  │
│ [https://vaztechs.com/categories/coffee-beans          ]        │
│ Leave blank to use default                                      │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ 🔍 SEO Preview:                                             ││
│ │                                                             ││
│ │ Coffee & Beans | Premium Coffee - VazTechs Coffee          ││
│ │ https://vaztechs.com › categories › coffee-beans           ││
│ │ Explore our selection of premium coffee beans from around  ││
│ │ the world. Single-origin, blends, light to dark roasts.    ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ Open Graph (Social Sharing):                                   │
│ OG Title:                                                       │
│ [Coffee & Beans | Premium Coffee                          ]    │
│                                                                 │
│ OG Description:                                                 │
│ [Explore our premium coffee beans...                       ]   │
│                                                                 │
│ OG Image:                                                       │
│ ┌──────────────────┐                                           │
│ │  [Preview Image] │  [Upload] [Use Category Image]           │
│ └──────────────────┘                                           │
│ Recommended: 1200x630px                                         │
│                                                                 │
│ Structured Data (Schema.org):                                  │
│ ☑ Generate CollectionPage schema                               │
│ ☑ Include breadcrumb schema                                    │
│ [View Generated JSON-LD]                                        │
│                                                                 │
│ Indexing:                                                       │
│ ● Allow search engines to index this category                  │
│ ○ Noindex (prevent indexing)                                   │
│                                                                 │
│ ☐ Nofollow links on this page                                  │
│                                                                 │
│                                                   [Save SEO Settings]│
└─────────────────────────────────────────────────────────────────┘
```

**SEO Features**:

1. **Page Title (Meta Title)**:
   - Used in `<title>` tag
   - Shown in search results
   - Recommended: 50-60 characters
   - Character counter with color coding (green/orange/red)

2. **Meta Description**:
   - Used in `<meta name="description">`
   - Shown in search results snippet
   - Recommended: 150-160 characters
   - Character counter

3. **Focus Keyword**:
   - Primary keyword for this category
   - Used for SEO analysis
   - Check keyword density in description

4. **URL Slug**:
   - URL-friendly identifier
   - Shows full URL preview
   - Copy to clipboard button

5. **Canonical URL**:
   - Prevent duplicate content issues
   - Auto-generated by default
   - Override if needed

6. **SEO Preview**:
   - Live preview of Google search result
   - Shows title, URL, description as it would appear
   - Updates in real-time as fields change

7. **Open Graph Tags**:
   - For social media sharing (Facebook, LinkedIn)
   - OG Title, Description, Image
   - Option to use same as meta tags or customize

8. **Structured Data**:
   - JSON-LD schema markup
   - CollectionPage schema for category
   - Breadcrumb schema for navigation
   - Preview generated markup

9. **Indexing Controls**:
   - Allow/prevent search engine indexing
   - Noindex: Hide from search results
   - Nofollow: Don't follow links

---

### Tab 5: Advanced

```
┌─────────────────────────────────────────────────────────────────┐
│ Advanced Settings                                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Custom Fields:                                                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Field Name         │ Field Value                            ││
│ │─────────────────────────────────────────────────────────────││
│ │ banner_color       │ #3B82F6                                ││
│ │ featured_video_url │ https://youtube.com/...                ││
│ │ custom_css_class   │ coffee-category                        ││
│ └─────────────────────────────────────────────────────────────┘│
│ [+ Add Custom Field]                                            │
│                                                                 │
│ Category Filters:                                               │
│ Select which filters are available for this category:          │
│ ☑ Price Range                                                   │
│ ☑ Brand                                                         │
│ ☑ Roast Level (Coffee-specific)                                │
│ ☑ Origin (Coffee-specific)                                     │
│ ☐ Rating                                                        │
│                                                                 │
│ Permissions:                                                    │
│ Who can view this category:                                     │
│ ● Everyone                                                      │
│ ○ Logged-in users only                                         │
│ ○ Specific user roles: [Select roles ▾]                        │
│                                                                 │
│ Access Control:                                                 │
│ ☐ Require minimum purchase history ($500)                      │
│ ☐ Restrict by customer segment: [VIP ▾]                        │
│                                                                 │
│ Related Categories:                                             │
│ Suggest these categories to shoppers:                           │
│ • Tea                                                           │
│ • Brewing Equipment                                             │
│ [+ Add Related Category]                                        │
│                                                                 │
│ Redirect:                                                       │
│ ☐ Redirect this category to another URL                        │
│   Target URL: [                                         ]       │
│   Redirect Type: [301 Permanent ▾]                             │
│                                                                 │
│ Analytics:                                                      │
│ ☑ Track category page views                                    │
│ ☑ Track product click-through from category                    │
│ Google Analytics Category: [Coffee/Beans               ]        │
│                                                                 │
│ Danger Zone:                                                    │
│ [Delete Category]                                               │
│ ⚠️ This will not delete products, only the category.           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Advanced Features**:

1. **Custom Fields**:
   - Key-value pairs for extensibility
   - Used by themes/plugins
   - Examples: Banner color, video URLs, CSS classes

2. **Category Filters**:
   - Choose which product filters to show
   - Faceted search/filtering
   - Can be category-specific

3. **Permissions**:
   - Control who can view category
   - Public, logged-in only, or role-based
   - For B2B or members-only categories

4. **Access Control**:
   - Advanced restrictions
   - Minimum purchase requirement
   - Customer segment filtering

5. **Related Categories**:
   - Suggest related categories to shoppers
   - Cross-merchandising
   - Shown on category page sidebar

6. **Redirect**:
   - Redirect category URL to another page
   - 301 (permanent) or 302 (temporary)
   - Useful for retired categories

7. **Analytics**:
   - Tracking settings
   - Google Analytics integration
   - Category-specific tracking

8. **Danger Zone**:
   - Delete category button
   - Warning: Deleting category doesn't delete products
   - Requires confirmation

---

## Special Features

### Bulk Category Operations

**Bulk Edit Modal** (select multiple categories in tree):
```
┌─────────────────────────────────────────────────────────────────┐
│ Bulk Edit Categories (5 selected)                      [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Apply to selected categories:                                  │
│                                                                 │
│ Visibility:                                                     │
│ ○ No change                                                     │
│ ○ Set to Visible                                                │
│ ○ Set to Hidden                                                 │
│                                                                 │
│ Display in Navigation:                                          │
│ ☐ Main Menu                                                     │
│ ☐ Footer                                                        │
│ ☐ Mobile Menu                                                   │
│ ☐ (Leave unchecked to not change)                              │
│                                                                 │
│ Template:                                                       │
│ [No change                                            ▾]        │
│                                                                 │
│ SEO:                                                            │
│ ☐ Allow indexing                                                │
│ ☐ Prevent indexing (noindex)                                    │
│                                                                 │
│                                     [Cancel] [Apply Changes]    │
└─────────────────────────────────────────────────────────────────┘
```

### Import Categories from CSV

**Import Modal**:
```
┌─────────────────────────────────────────────────────────────────┐
│ Import Categories                                       [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Upload CSV File:                                                │
│ [Choose File] categories-import.csv                             │
│                                                                 │
│ CSV Format:                                                     │
│ name, parent, slug, description, visible                        │
│                                                                 │
│ Example:                                                        │
│ Coffee & Beans,,coffee-beans,"Premium coffee",true             │
│ Whole Bean,Coffee & Beans,whole-bean,"Whole beans",true        │
│                                                                 │
│ [Download Template CSV]                                         │
│                                                                 │
│ Import Options:                                                 │
│ ● Create new categories only                                   │
│ ○ Update existing categories (match by slug)                   │
│ ○ Create and update                                             │
│                                                                 │
│ ☐ Skip if parent doesn't exist                                 │
│ ☐ Validate before import (dry run)                             │
│                                                                 │
│                                    [Cancel] [Import Categories] │
└─────────────────────────────────────────────────────────────────┘
```

### Export Category Structure

**Export Formats**:
- **CSV**: Flat list with parent references
- **JSON**: Hierarchical tree structure
- **XML**: Hierarchical with full details

**Export Options**:
```
☑ Include product assignments
☑ Include SEO data
☑ Include display settings
☐ Include custom fields
```

---

## Workflows

### Workflow 1: Create New Top-Level Category

1. User clicks "+ New Category" button
2. Category detail panel opens with blank form
3. User enters:
   - Name: "Coffee & Beans"
   - Slug: Auto-generated "coffee-beans" (editable)
   - Description: Rich text
   - Image: Upload
4. Auto-save triggers 2 seconds after typing stops
5. Category appears in tree (left panel)
6. User can now add subcategories or assign products

### Workflow 2: Create Subcategory

1. User selects parent category in tree
2. Clicks "+ New Subcategory" or parent's Actions > "Add Subcategory"
3. Category detail panel opens
4. Parent Category field pre-filled
5. User enters name, slug, description
6. Auto-save
7. Subcategory appears nested under parent in tree

### Workflow 3: Reorganize Categories via Drag-and-Drop

1. User clicks and holds category name in tree
2. Category becomes semi-transparent (dragging state)
3. User drags to new position
4. Valid drop targets highlight in blue
5. Invalid targets show red/prohibited cursor
6. User drops category
7. Category moves to new position
8. Tree updates
9. Parent-child relationships updated
10. Sort order recalculated
11. Success toast: "Category moved successfully"

### Workflow 4: Assign Products to Category

1. User selects category in tree
2. Opens "Products" tab
3. Clicks "+ Add Products"
4. Product selector modal opens
5. User searches/filters products
6. Selects multiple products via checkboxes
7. Clicks "Add Products"
8. Products added to category
9. Table updates with new products
10. Product count in tree updates
11. Success toast: "5 products added to Coffee & Beans"

### Workflow 5: Optimize Category for SEO

1. User selects category in tree
2. Opens "SEO" tab
3. Fills in:
   - Page Title (checks character count)
   - Meta Description (checks character count)
   - Focus Keyword
4. Reviews SEO Preview (live updates)
5. Uploads OG Image for social sharing
6. Enables structured data checkboxes
7. Auto-saves settings
8. Success indicator: "SEO settings saved ✓"

### Workflow 6: Schedule Seasonal Category

1. User selects category (e.g., "Holiday Gifts")
2. Opens "Display" tab
3. Checks "Schedule category visibility"
4. Sets:
   - Show from: Nov 1, 2025
   - Hide after: Dec 31, 2025
5. Saves settings
6. Category automatically shown/hidden on schedule
7. Badge in tree shows schedule: 🕐

### Workflow 7: Bulk Hide Multiple Categories

1. User expands tree to show all categories
2. Selects checkboxes for 5 categories
3. Clicks "Bulk Edit" button (appears when items selected)
4. Bulk Edit modal opens
5. Selects "Set to Hidden" under Visibility
6. Clicks "Apply Changes"
7. All 5 categories hidden
8. Tree updates (hidden icon 👁️‍🗨️ appears)
9. Success toast: "5 categories updated"

---

## Component Specifications

### Tree Node
- **Height**: 40px
- **Indent**: 20px per level
- **Font**: 14px body, 12px product count
- **Hover**: Light gray background (#F9FAFB)
- **Selected**: Blue background (#EFF6FF)
- **Dragging**: 50% opacity

### Category Detail Panel
- **Width**: 60% of screen (resizable)
- **Tabs**: 40px height
- **Form Fields**: Standard input styling
- **Auto-save Indicator**: Top-right corner

### Buttons
- **Primary**: Blue (#3B82F6) - Save, Add
- **Secondary**: Gray border - Cancel, Export
- **Destructive**: Red (#EF4444) - Delete

---

## Validation Rules

### Category Name
- Required
- Max 100 characters
- Must be unique within same parent level

### Slug
- Required
- Max 100 characters
- Lowercase alphanumeric + hyphens only
- Must be globally unique
- Cannot start/end with hyphen

### Parent Category
- Cannot select self
- Cannot select own descendant (prevent circular reference)
- Max depth: 5 levels (configurable)

### Description
- Optional
- Max 5,000 characters

### Image
- Max file size: 2MB
- Formats: JPG, PNG, WebP, SVG
- Recommended: 800×600px

---

## Accessibility Requirements

### WCAG 2.1 Level AA Compliance

**Keyboard Navigation**:
- Tab through tree nodes and form fields
- Arrow keys to navigate tree (up/down/left/right)
- Enter to select node
- Space to expand/collapse
- Shift+Arrow for multi-select

**Screen Reader Support**:
- Tree structure announced (level, position)
- Expanded/collapsed state announced
- Product count announced
- Form labels associated
- Validation errors announced

**Visual Accessibility**:
- Focus indicators visible (2px blue ring)
- Sufficient contrast (4.5:1 minimum)
- Icons supplemented with text
- Drag-and-drop has keyboard alternative

---

## Performance Requirements

### Load Time Targets
- **Initial Page Load**: <2 seconds
- **Tree Expansion**: <300ms
- **Category Detail Load**: <500ms
- **Drag-and-Drop Update**: <200ms
- **Auto-save**: <1 second

### Optimization
- Lazy load tree nodes (load children on expand)
- Virtual scrolling for large product lists
- Debounce search and auto-save
- Cache category tree structure

---

## Business Rules Enforced

### Category Management
- **BR-CAT-001**: Category names must be unique within parent
- **BR-CAT-002**: Slugs must be globally unique
- **BR-CAT-003**: Max tree depth: 5 levels
- **BR-CAT-004**: Cannot delete category with products (must reassign first)
- **BR-CAT-005**: URL structure must be valid and SEO-friendly

### SEO
- **BR-SEO-001**: Page titles should be 50-60 characters
- **BR-SEO-002**: Meta descriptions should be 150-160 characters
- **BR-SEO-003**: Slugs must be URL-safe (lowercase, alphanumeric, hyphens)

---

## Error States

### Category Not Found
```
Right Panel:
⚠️ Category Not Found
The selected category no longer exists or has been deleted.
[Select another category]
```

### Duplicate Slug
```
Inline Error:
❌ Slug "coffee-beans" is already in use
Please choose a different slug
```

### Max Depth Exceeded
```
Toast (Red):
❌ Cannot create subcategory
Maximum category depth (5 levels) exceeded
```

---

## Success States

### Category Created
```
Toast (Green):
✓ Category "Coffee & Beans" created successfully
```

### Category Moved
```
Toast (Green):
✓ Category moved successfully
"Whole Bean" is now a subcategory of "Coffee & Beans"
```

### Products Assigned
```
Toast (Green):
✓ 5 products added to Coffee & Beans
```

---

## Technical Specifications

### API Endpoints (Examples)

**Get Category Tree**:
```
GET /api/admin/categories/tree
Response: {
  categories: [
    {
      id: 1,
      name: "Coffee & Beans",
      slug: "coffee-beans",
      parent_id: null,
      product_count: 23,
      children: [...]
    }
  ]
}
```

**Update Category**:
```
PATCH /api/admin/categories/:id
Body: {
  name: "Coffee & Beans",
  slug: "coffee-beans",
  description: "...",
  visible: true
}
Response: { success: true, category: {...} }
```

**Reorder Categories**:
```
POST /api/admin/categories/reorder
Body: {
  category_id: 5,
  new_parent_id: 2,
  new_position: 3
}
Response: { success: true }
```

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |

---

## Related Screens

- **ADMIN-PROD-001**: Products List (View products in category)
- **ADMIN-PROD-002**: Products Create/Edit (Assign products to categories)
- **ADMIN-ANA-001**: Analytics Dashboard (Category performance)

---

## Summary

The **Categories Management** screen (ADMIN-CAT-001) provides intuitive tools for organizing product catalogs through hierarchical categories.

**Key Features**:
- **Interactive Tree View**: Visual category hierarchy with expand/collapse
- **Drag-and-Drop**: Easy reorganization of categories
- **Product Assignment**: Manage category-product relationships
- **SEO Optimization**: Meta tags, URLs, structured data
- **Display Control**: Visibility, navigation, scheduling
- **Multi-Tab Interface**: General, Products, Display, SEO, Advanced
- **Bulk Operations**: Edit, import, export multiple categories
- **Auto-Save**: Changes saved automatically
- **Scheduled Visibility**: Auto-show/hide seasonal categories

**Design Specifications**:
- ~30 pages of detailed specifications
- Two-panel layout: Tree (40%) + Detail (60%)
- 5 tabs for comprehensive category management
- Full SEO control with live previews
- Drag-and-drop with visual feedback
- WCAG 2.1 AA accessibility compliant
- Medium complexity, estimated 4-6 hours design time

This screen is essential for catalog managers and content teams to organize products effectively and optimize category pages for discovery and SEO.