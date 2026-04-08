# 📅 Interactive Wall Calendar

A beautiful, fully responsive wall calendar component built with Next.js 14+, React, and Tailwind CSS. Features interactive date range selection, persistent notes, holiday markers, and a realistic wall calendar aesthetic.

## ✨ Features

- **Wall Calendar Design**: Authentic physical calendar look with spiral holes and nail mount points
- **Interactive Date Range Selection**: Click two dates to select a range with visual feedback
- **Persistent Notes**: Save notes for selected date ranges (stored in browser localStorage)
- **Holiday Markers**: Visual indicators for major US holidays
- **Fully Responsive**: Desktop sidebar layout, mobile stacked layout
- **Dark Mode Support**: Full dark mode support with Tailwind CSS
- **Month Navigation**: Easy month-to-month navigation with "Today" quick action
- **Smooth Animations**: Polished interactions and transitions
- **LocalStorage Integration**: All data persists locally - no backend needed

## 🚀 Quick Start

### Prerequisites
- Node.js 22+ 
- npm or yarn

### Installation

```bash
# Clone or navigate to project
cd /home/ghanshyam-singh/Desktop/calender

# Install dependencies
npm install
# or
yarn install
```

### Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the calendar.

## 📦 Project Structure

```
calender/
├── app/
│   ├── components/
│   │   ├── Calendar.tsx              # Main calendar container
│   │   ├── CalendarGrid.tsx          # Date grid with selection
│   │   ├── HeroImage.tsx             # Top image with wall aesthetics
│   │   ├── MonthNavigator.tsx        # Month/year navigation
│   │   └── NotesSection.tsx          # Notes panel
│   ├── hooks/
│   │   └── useCalendarState.ts       # Complete state management
│   ├── utils/
│   │   ├── dateHelpers.ts            # Date utilities
│   │   ├── holidays.ts               # Holiday definitions
│   │   └── storage.ts                # localStorage helpers
│   ├── styles/
│   │   └── calendar.css              # Custom animations & styles
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── package.json
└── README.md
```

## 🎮 How to Use

### 1. Select a Date Range
- Click on a date to set the start date (highlighted in blue)
- Click another date to set the end date
- The range between them will be highlighted in light blue
- Click a date in the range to reset and start over

### 2. Add Notes
- After selecting a date range, the notes section becomes active
- Type your note in the textarea
- Click "Save Note" or press Ctrl+Enter
- Notes are automatically saved to your browser's localStorage

### 3. Navigate Months
- Use the arrow buttons to go to previous/next month
- Click "Today" to jump back to current month
- All date ranges are preserved when navigating

### 4. View Holidays
- Holidays are marked with a small yellow dot
- Hover over a holiday to see its name

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Storage**: Browser localStorage (client-side)
- **Dark Mode**: Tailwind CSS built-in

## 📋 Dependencies

```json
{
  "next": "^14.0.0",
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "lucide-react": "^latest"
}
```

### Install Lucide Icons (if not already installed)

```bash
npm install lucide-react
```

## 🎨 Customization

### Change Holiday List
Edit `/app/utils/holidays.ts` to add/remove holidays:

```typescript
export const getHolidaysForYear = (year: number): Holiday[] => {
  return [
    {
      date: new Date(year, 0, 1),
      name: "New Year's Day",
      color: "bg-red-100 dark:bg-red-900",
    },
    // Add more holidays here
  ];
};
```

### Customize Colors
The calendar uses Tailwind color classes. Edit component classNames to change:
- Blue theme: Change `blue-*` classes to your preferred color
- Accent colors: Modify `amber-*`, `orange-*` classes

### Dark Mode
Dark mode is enabled by default. Toggle in browser DevTools or system preferences.

## 💾 Data Persistence

All notes are saved locally in `localStorage` under the key `calendar_notes`. 

**Data Structure:**
```typescript
interface Note {
  id: string;
  dateRange: {
    start: string;  // ISO date string
    end: string;    // ISO date string
  };
  content: string;
  createdAt: string;  // ISO timestamp
}
```

**Clear all notes:**
```javascript
localStorage.removeItem("calendar_notes");
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build static export
npm run build

# Drag & drop dist folder to Netlify
```

## 📱 Responsive Breakpoints

- **Mobile** (< 1024px): Stacked layout, calendar full width, notes below
- **Desktop** (≥ 1024px): 2/3 calendar + 1/3 sticky notes sidebar

## 🧪 Testing Checklist

- [ ] Date range selection works correctly
- [ ] Notes save and persist after page refresh
- [ ] Holidays display with indicators
- [ ] Month navigation works smoothly
- [ ] Dark mode toggles correctly
- [ ] Responsive layout adapts to screen size
- [ ] LocalStorage contains proper note data

## 🎯 Key Features Explained

### Date Range Selection Logic
1. **First Click**: Sets start date
2. **Second Click**: Sets end date (auto-swaps if before start)
3. **Third Click**: Resets and starts new selection
4. All dates in range are highlighted with visual feedback

### Wall Calendar Aesthetic
- Spiral binding holes on left and right sides
- Central mounting nail point at top
- Paper texture overlay
- Realistic shadows and depth

### Notes Management
- Notes linked to specific date ranges
- Soft delete with undo (stored in localStorage)
- Display only notes for selected range
- Timestamp for each note

## 🐛 Troubleshooting

### Notes not saving?
- Check if localStorage is enabled in browser
- Check browser DevTools → Application → LocalStorage

### Calendar not rendering?
- Ensure `lucide-react` is installed: `npm install lucide-react`
- Clear Next.js cache: `rm -rf .next && npm run dev`

### Dark mode not working?
- Check system preferences or use DevTools theme toggle
- Ensure Tailwind dark mode is configured in `tailwind.config.js`

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🤝 Contributing

Suggestions and improvements welcome! 

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using Next.js and Tailwind CSS**