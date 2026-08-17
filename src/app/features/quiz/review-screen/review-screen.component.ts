import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizStateService } from '../../../core/services/quiz-state.service';

@Component({
  selector: 'app-review-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review-screen.component.html',
  styleUrl: './review-screen.component.css',
})
export class ReviewScreenComponent {
  quizState = inject(QuizStateService);

  questions = this.quizState.questions;
  answers = this.quizState.answers;

  isAnswered(questionId: number): boolean {
    return this.answers().has(questionId);
  }

  goToQuestion(index: number) {
    this.quizState.goToQuestion(index);
  }

  submit() {
    this.quizState.submitExam();
  }
}
