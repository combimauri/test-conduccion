import { Injectable, computed, signal } from '@angular/core';
import { Question } from '../models/question.model';
import { QuestionService } from './question.service';

export type QuizStatus = 'intro' | 'active' | 'review' | 'results';

@Injectable({
  providedIn: 'root',
})
export class QuizStateService {
  // Config
  readonly REQUIRED_QUESTIONS = 10;
  // Passing criteria: Max 1 error allowed to pass (Strict 90%)
  private readonly MAX_ERRORS_ALLOWED = 1;

  // State Signals
  private _status = signal<QuizStatus>('intro');
  private _questions = signal<Question[]>([]);
  private _currentIndex = signal<number>(0);
  private _answers = signal<Map<number, number>>(new Map()); // QuestionID -> OptionIndex

  // Exposed Signals
  readonly status = this._status.asReadonly();
  readonly questions = this._questions.asReadonly();
  readonly currentIndex = this._currentIndex.asReadonly();
  // Computed Signal for current Question
  readonly currentQuestion = computed(() => {
    const questions = this._questions();
    const index = this._currentIndex();
    return questions[index];
  });

  readonly answers = this._answers.asReadonly();

  // Derived State (Computed)
  readonly isLastQuestion = computed(() => this._currentIndex() === this._questions().length - 1);
  readonly isFirstQuestion = computed(() => this._currentIndex() === 0);

  readonly progress = computed(() => {
    const total = this._questions().length;
    if (total === 0) return 0;
    const answeredCount = this._answers().size;
    // Just a simple ratio of answered questions vs total
    return Math.round((answeredCount / total) * 100);
  });

  readonly results = computed(() => {
    if (this._status() !== 'results') return null;

    let correctCount = 0;
    const questions = this._questions();
    const answers = this._answers();

    questions.forEach((q) => {
      if (answers.get(q.id) === q.correctOptionIndex) {
        correctCount++;
      }
    });

    const incorrectCount = questions.length - correctCount;
    const passed = incorrectCount <= this.MAX_ERRORS_ALLOWED;

    return {
      correctCount,
      incorrectCount,
      total: questions.length,
      passed,
      scorePercentage: (correctCount / questions.length) * 100,
    };
  });

  constructor(private questionService: QuestionService) {}

  startQuiz() {
    const questions = this.questionService.getRandomQuestions(this.REQUIRED_QUESTIONS);
    this._questions.set(questions);
    this._answers.set(new Map());
    this._currentIndex.set(0);
    this._status.set('active');
  }

  selectAnswer(questionId: number, optionIndex: number) {
    this._answers.update((map) => {
      const newMap = new Map(map);
      newMap.set(questionId, optionIndex);
      return newMap;
    });
  }

  nextQuestion() {
    if (!this.isLastQuestion()) {
      this._currentIndex.update((i) => i + 1);
    } else {
      // Last question, go to review? Or just stay?
      // Requirement: "Al responder la pregunta 10... pantalla de revisión"
      // We'll handle navigation to review explicitly via a generic 'goToReview' method.
      this.goToReview();
    }
  }

  prevQuestion() {
    if (!this.isFirstQuestion()) {
      this._currentIndex.update((i) => i - 1);
    }
  }

  goToQuestion(index: number) {
    if (index >= 0 && index < this._questions().length) {
      this._currentIndex.set(index);
      // Ensure we are in active mode to see the question
      this._status.set('active');
    }
  }

  goToReview() {
    this._status.set('review');
  }

  submitExam() {
    this._status.set('results');
  }

  restart() {
    this._status.set('intro');
    this._questions.set([]);
    this._answers.set(new Map());
  }
}
