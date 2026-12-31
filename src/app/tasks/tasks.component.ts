import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';

import { TaskComponent } from './task/task.component';
import { NewTaskComponent } from './new-task/new-task.component';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, NewTaskComponent],
})
export class TasksComponent {
  readonly userId = input.required<string>();
  readonly name = input.required<string>();

  readonly isAddingTask = signal(false);

  private readonly tasksService = inject(TasksService);

  readonly selectedUserTasks = computed(() => this.tasksService.getUserTasks(this.userId()));

  onStartAddTask() {
    this.isAddingTask.set(true);
  }

  onCloseAddTask() {
    this.isAddingTask.set(false);
  }
}
