import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../chat-service';

@Component({
  selector: 'app-chat-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-component.html',
  styleUrl: './chat-component.css',
})
export class ChatComponent implements OnInit {
  
  readonly chat = inject(ChatService)

  text = ""

  async ngOnInit(){
    await this.chat.init()
  }

  async send(){
    await this.chat.send(this.text)
    this.text=""
  }
}
