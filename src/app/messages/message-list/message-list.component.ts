import { Component, OnInit } from '@angular/core';
import { Message } from '../message.model';

@Component({
  selector: 'cms-message-list',
  standalone: false,
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.css',
})
export class MessageListComponent implements OnInit {
  messages: Message[] = [
    new Message('1', 'message1', 'message message', 'Yuki'),
    new Message('2', 'message2', 'message message', 'Yuki'),
    new Message('3', 'message3', 'message message', 'Yuki')
  ];

  constructor(){}

  ngOnInit(): void {}

  onAddMessage(message: Message){
    this.messages.push(message);
  }
}