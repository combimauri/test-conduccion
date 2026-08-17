import { Component, input, output } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Question } from '../../../core/models/question.model';

@Component({
  selector: 'app-question-card',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './question-card.component.html',
  styleUrl: './question-card.component.css',
})
export class QuestionCardComponent {
  question = input.required<Question>();
  selectedOptionIndex = input<number | undefined>(undefined);
  selectOption = output<number>();

  onSelect(index: number) {
    this.selectOption.emit(index);
  }
}
