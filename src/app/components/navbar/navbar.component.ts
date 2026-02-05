import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  template:  `
  <div class="nav-bar">
    <a href="/">Home</a>
  </div>
`,
  styles: [`
    .nav-bar {
         flex-shrink: 0;
         background-color: red;
         color: white;
         padding: 20px 0;
         width: 100%;
       }

      a {
      color:white !important;
      font-weight:500;
      padding:20px;
      }
   
       @media (max-width: 768px) {
         .nav-bar {
           text-align: center;
         }
       }
   
       @media (min-width: 769px) {
         .nav-bar {
           text-align: right;
           padding-right: 20px;
         }
       }
     `
  ]
})
export class NavbarComponent {

}
