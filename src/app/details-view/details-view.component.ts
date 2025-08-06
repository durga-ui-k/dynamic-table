
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-details-view',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './details-view.component.html',
  styleUrls: ['./details-view.component.css']
})
export class DetailsViewComponent implements OnInit {
  item: any;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }
  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.dataService.getData().subscribe(data => {
        this.item = data.find(d => d.id.toString() === id);
      });
    }
  }
}