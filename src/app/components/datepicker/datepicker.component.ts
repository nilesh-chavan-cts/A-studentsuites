import { Component, OnInit, forwardRef, Input, ElementRef, ViewChild, HostListener } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormControl } from '@angular/forms';

@Component({
  selector: 'app-datepicker',
  templateUrl: './datepicker.component.html',
  styleUrls: ['./datepicker.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatepickerComponent),
      multi: true
    }
  ]
})
export class DatepickerComponent implements OnInit, ControlValueAccessor {
  @ViewChild('dateInput') dateInput!: ElementRef;
  @ViewChild('calendarContainer') calendarContainer!: ElementRef;
  
  @Input() placeholder = 'DD/MM/YYYY';
  @Input() disabled = false;
  @Input() minYear = 1900;
  @Input() maxYear = new Date().getFullYear();
  
  displayValue = '';
  showCalendar = false;
  selectedDate: Date | null = null;
  currentMonth: Date = new Date();
  
  days: (number | null)[] = [];
  months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  shortDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  
  yearsList: number[] = [];
  showYearSelector = false;
  
  onChange: any = () => {};
  onTouched: any = () => {};
  
  constructor() { }

  ngOnInit() {
    this.generateYearsList();
    this.currentMonth = new Date();
    this.generateCalendar();
  }
  
  generateYearsList() {
    this.yearsList = [];
    for (let year = this.minYear; year <= this.maxYear; year++) {
      this.yearsList.push(year);
    }
    // Reverse to show newest years first
    this.yearsList.reverse();
  }
  
  generateCalendar() {
    // Reset days array
    this.days = [];
    
    // Get first day of month
    const firstDay = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth(),
      1
    );
    
    // Get last day of month
    const lastDay = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      0
    );
    
    // Fill in empty days from previous month
    const firstDayOfWeek = firstDay.getDay();
    for (let i = 0; i < firstDayOfWeek; i++) {
      this.days.push(null);
    }
    
    // Fill in days of current month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      this.days.push(day);
    }
  }
  
  toggleCalendar() {
    if (!this.disabled) {
      this.showCalendar = !this.showCalendar;
      if (this.showCalendar) {
        this.showYearSelector = false;
        if (this.selectedDate) {
          this.currentMonth = new Date(
            this.selectedDate.getFullYear(),
            this.selectedDate.getMonth(),
            1
          );
        }
        this.generateCalendar();
      }
    }
  }
  
  previousMonth(event: Event) {
    event.stopPropagation();
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1,
      1
    );
    this.generateCalendar();
  }
  
  nextMonth(event: Event) {
    event.stopPropagation();
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1
    );
    this.generateCalendar();
  }
  
  toggleYearSelector(event: Event) {
    event.stopPropagation();
    this.showYearSelector = !this.showYearSelector;
  }
  
  selectYear(year: number, event: Event) {
    event.stopPropagation();
    this.currentMonth = new Date(
      year,
      this.currentMonth.getMonth(),
      1
    );
    this.generateCalendar();
    this.showYearSelector = false;
  }
  
  selectDate(day: number | null, event: Event) {
    event.stopPropagation();
    if (day === null) return;
    
    this.selectedDate = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth(),
      day
    );
    
    this.displayValue = this.formatDate(this.selectedDate);
    this.onChange(this.selectedDate);
    this.onTouched();
    this.showCalendar = false;
  }
  
  formatDate(date: Date): string {
    if (!date) return '';
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}/${month}/${year}`;
  }
  
  parseDate(dateStr: string): Date | null {
    if (!dateStr) return null;
    
    // Handle DD/MM/YYYY format
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      
      if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
        return new Date(year, month, day);
      }
    }
    
    return null;
  }
  
  isSelected(day: number | null): boolean {
    if (!this.selectedDate || day === null) return false;
    
    return this.selectedDate.getDate() === day && 
           this.selectedDate.getMonth() === this.currentMonth.getMonth() &&
           this.selectedDate.getFullYear() === this.currentMonth.getFullYear();
  }
  
  onInputChange(event: any) {
    const value = event.target.value;
    const date = this.parseDate(value);
    
    if (date) {
      this.selectedDate = date;
      this.onChange(date);
    } else {
      this.selectedDate = null;
      this.onChange(null);
    }
  }
  
  // ControlValueAccessor methods
  writeValue(date: Date): void {
    this.selectedDate = date;
    this.displayValue = date ? this.formatDate(date) : '';
  }
  
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
  
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.dateInput?.nativeElement || !this.calendarContainer?.nativeElement) return;
    
    const clickedInput = this.dateInput.nativeElement.contains(event.target);
    const clickedCalendar = this.calendarContainer.nativeElement.contains(event.target);
    
    // Only close calendar if clicked outside both input and calendar
    if (!clickedInput && !clickedCalendar && this.showCalendar) {
      this.showCalendar = false;
      this.showYearSelector = false;
    }
  }
}