import { Component, OnInit } from '@angular/core';
import { DataService } from '../data.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table-view.component.html',
  styleUrls: ['./table-view.component.css']
})
export class TableViewComponent implements OnInit {
  data: any[] = [];
  headers: string[] = [];
  editingRowIndex: number | null = null;
  originalRowData: any = null; // To store data for cancel functionality

  constructor(private dataService: DataService, private router: Router) { }

  ngOnInit(): void {
    this.dataService.getData().subscribe(response => {
      this.data = response;
      if (this.data.length > 0) {
        // Get all keys from the first object for headers
        this.headers = Object.keys(this.data[0]);
      }
    });
  }

  viewDetails(item: any, rowIndex: number): void {
    // Prevent navigation to details page if the row is being edited
    if (this.editingRowIndex === rowIndex) {
      return;
    }
    this.router.navigate(['/details', item.id]);
  }

  startEditing(rowIndex: number): void {
    this.editingRowIndex = rowIndex;
    // Keep a copy of the original row data in case of cancellation
    this.originalRowData = { ...this.data[rowIndex] };
  }

  saveEditing(rowIndex: number): void {
    // In a real app, you would send the updated this.data[rowIndex] to a backend API.
    // For this example, we just exit the editing state to commit the changes to the local table.
    this.editingRowIndex = null;
    this.originalRowData = null;
  }

  cancelEditing(rowIndex: number): void {
    // Revert the row's data to its original state before editing began
    if (this.originalRowData) {
      this.data[rowIndex] = this.originalRowData;
    }
    this.editingRowIndex = null;
    this.originalRowData = null;
  }
}