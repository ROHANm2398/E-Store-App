import { Component } from '@angular/core';
import { MatDialogActions, MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout-dialogue',
  standalone: true,
  imports: [MatDialogActions,MatDialogContent],
  templateUrl: './logout-dialogue.component.html',
  styleUrl: './logout-dialogue.component.scss'
})
export class LogoutDialogueComponent {
  constructor(private dialogRef: MatDialogRef<LogoutDialogueComponent>, private router: Router ){}

  onClose() {
    this.dialogRef.close();
  }

  onLogout() {
    localStorage.removeItem('token');
    this.dialogRef.close();
    this.router.navigate(['/login']);
  }
}
