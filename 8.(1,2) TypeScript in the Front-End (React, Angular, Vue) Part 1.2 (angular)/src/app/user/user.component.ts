import { Component } from '@angular/core';
import { LoggerService } from '../logger.service';

@Component({
  selector: 'app-user',
  standalone: true, 
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  title = "logger test";

  constructor(private logger: LoggerService) {
    this.logger.log("UserComponent loaded");
  }

  logMessage() {
    this.logger.log("Button clicked");
  }
}
