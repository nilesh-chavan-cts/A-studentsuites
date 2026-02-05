import { Component } from '@angular/core';

@Component({
  selector: 'app-licence',
  template: `
    <div class="licence-bar">
      <span>&copy; 2025 A+ Student Suites</span>
    </div>
  `,
  styles: [
    `
 .licence-bar {
      flex-shrink: 0;
      background-color: black;
      color: white;
      padding: 20px 0;
      width: 100%;
    }

    @media (max-width: 768px) {
      .licence-bar {
        text-align: center;
      }
    }

    @media (min-width: 769px) {
      .licence-bar {
        text-align: right;
        padding-right: 20px;
      }
    }
  `
  ]
})
export class LicenceComponent {

}
