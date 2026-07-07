import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Task {
  _id: string;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-frontend');

  tasks = signal<Task[]>([]);   // ⬅️ ഇപ്പോൾ signal ആയി മാറ്റി
  newTaskTitle = '';

  private apiUrl = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) {
    this.loadTasks();
  }

  loadTasks() {
    this.http.get<Task[]>(this.apiUrl).subscribe((data) => {
      this.tasks.set(data);   // ⬅️ .set() ഉപയോഗിച്ച് update ചെയ്യുന്നു
    });
  }

  addTask() {
    if (!this.newTaskTitle.trim()) return;

    this.http.post<Task>(this.apiUrl, { title: this.newTaskTitle }).subscribe(() => {
      this.newTaskTitle = '';
      this.loadTasks();
    });
  }

  toggleCompleted(task: Task) {
  this.http.put<Task>(`${this.apiUrl}/${task._id}`, { completed: !task.completed }).subscribe(() => {
    this.loadTasks();
  });
}

  deleteTask(id: string) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadTasks();
    });
  }
}