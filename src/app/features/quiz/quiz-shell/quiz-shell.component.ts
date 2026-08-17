import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizStateService } from '../../../core/services/quiz-state.service';
import { QuestionCardComponent } from '../question-card/question-card.component';
import { ReviewScreenComponent } from '../review-screen/review-screen.component';
import { ResultsScreenComponent } from '../results-screen/results-screen.component';

@Component({
  selector: 'app-quiz-shell',
  standalone: true,
  imports: [CommonModule, QuestionCardComponent, ReviewScreenComponent, ResultsScreenComponent],
  templateUrl: './quiz-shell.component.html',
  styleUrl: './quiz-shell.component.css',
})
export class QuizShellComponent {
  quizState = inject(QuizStateService);

  status = this.quizState.status;
  currentQuestion = this.quizState.currentQuestion;
  currentIndex = this.quizState.currentIndex;
  totalQuestions = this.quizState.questions; // Signal<Question[]>
  answers = this.quizState.answers;

  get currentAnswer() {
    return this.answers().get(this.currentQuestion().id);
  }

  startQuiz() {
    this.quizState.startQuiz();
  }

  onOptionSelected(index: number) {
    this.quizState.selectAnswer(this.currentQuestion().id, index);
  }

  next() {
    this.quizState.nextQuestion();
  }

  prev() {
    this.quizState.prevQuestion();
  }

  goToReview() {
    this.quizState.goToReview();
  }
}
