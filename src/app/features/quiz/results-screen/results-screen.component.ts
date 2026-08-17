import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizStateService } from '../../../core/services/quiz-state.service';

@Component({
  selector: 'app-results-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results-screen.component.html',
  styleUrl: './results-screen.component.css',
})
export class ResultsScreenComponent {
  quizState = inject(QuizStateService);
  results = this.quizState.results;
  questions = this.quizState.questions;
  answers = this.quizState.answers;

  restart() {
    this.quizState.restart();
  }

  isCorrect(questionId: number): boolean {
    const question = this.questions().find((q) => q.id === questionId);
    const userAnswer = this.answers().get(questionId);
    return question?.correctOptionIndex === userAnswer;
  }
}
