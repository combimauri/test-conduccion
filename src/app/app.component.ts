import { Component } from '@angular/core';
import { QuizShellComponent } from './features/quiz/quiz-shell/quiz-shell.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [QuizShellComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'test-conduccion';
}
