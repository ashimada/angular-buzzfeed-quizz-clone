import { Component } from '@angular/core';

import dataQuestions from './../../data/quizz_questions.json';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  finished = false;
  selectedOptions: string[] = [];
  questionIndex = 0;
  currentQuestion: any;
  title = dataQuestions.title;
  numberQuestions: number = dataQuestions.questions.length;
  result: string = '';

  constructor() {
    this.currentQuestion = dataQuestions.questions[this.questionIndex];
    console.log(this.currentQuestion);
  }

  registerSelectedOption(alias: string) {
    this.selectedOptions.push(alias);
    this.nextStep();
  }

  nextStep() {
    this.questionIndex++;
    if (this.questionIndex < this.numberQuestions) {
      this.currentQuestion = dataQuestions.questions[this.questionIndex];
    } else {
      this.finished = true;
      this.computeAnswers();
    }
  }

  computeAnswers() {
    const uniqueItems = [...new Set(this.selectedOptions)];
    let result: any = {};
    for (let item of uniqueItems) {
      const qty = this.selectedOptions.filter((value) => value == item).length;
      result[item] = qty;
    }
    const maxKey: string = Object.keys(result).reduce((a, b) => (result[a] > result[b] ? a : b));

    this.result = dataQuestions.results[maxKey as keyof typeof dataQuestions.results];
  }
}
