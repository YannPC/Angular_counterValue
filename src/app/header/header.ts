import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

counterValue = 0; 

IncrementFunc(): void{
this.counterValue+=1;
}

DecrementFunc(): void{
this.counterValue-=1;
}

ResetFunc(): void{
this.counterValue=0;
}
}
