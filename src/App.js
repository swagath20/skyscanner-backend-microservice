import React, { useState } from 'react';
import BpkCalendar, {
  CALENDAR_SELECTION_TYPE,
} from '@skyscanner/backpack-web/bpk-component-calendar';
import BpkButton from '@skyscanner/backpack-web/bpk-component-button';
import BpkText from '@skyscanner/backpack-web/bpk-component-text';
import format from 'date-fns/format';
import './App.scss';

// Configuration arrays and formatting functions required by BpkCalendar
const formatDateFull = (date) => format(date, 'EEEE, do MMMM yyyy');
const formatMonth = (date) => format(date, 'MMMM yyyy');

const daysOfWeek = [
  { name: 'Sunday', nameAbbr: 'Sun', index: 0, isWeekend: true },
  { name: 'Monday', nameAbbr: 'Mon', index: 1, isWeekend: false },
  { name: 'Tuesday', nameAbbr: 'Tue', index: 2, isWeekend: false },
  { name: 'Wednesday', nameAbbr: 'Wed', index: 3, isWeekend: false },
  { name: 'Thursday', nameAbbr: 'Thu', index: 4, isWeekend: false },
  { name: 'Friday', nameAbbr: 'Fri', index: 5, isWeekend: false },
  { name: 'Saturday', nameAbbr: 'Sat', index: 6, isWeekend: true },
];

function App() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  return (
    <div className="App">
      <header className="App-header">
        <BpkText tagName="h1" textStyle="xxl">
          Flight Schedule
        </BpkText>
      </header>

      <main className="App-main">
        <div className="App-calendar-container">
          <BpkCalendar
            id="flight-schedule-calendar"
            daysOfWeek={daysOfWeek}
            weekStartsOn={1}
            formatDateFull={formatDateFull}
            formatMonth={formatMonth}
            changeMonthLabel="Change month"
            nextMonthLabel="Next month"
            previousMonthLabel="Previous month"
            month={currentMonth}
            onMonthChange={(event, { month }) => setCurrentMonth(month)}
            onDateSelect={(date) => setSelectedDate(date)}
            date={selectedDate}
            selectionConfiguration={{
              type: CALENDAR_SELECTION_TYPE.single,
              date: selectedDate,
            }}
          />
        </div>

        <div className="App-button-container">
          <BpkButton onClick={() => alert(`Selected date: ${selectedDate ? formatDateFull(selectedDate) : 'None'}`)}>
            Continue
          </BpkButton>
        </div>
      </main>
    </div>
  );
}

export default App;