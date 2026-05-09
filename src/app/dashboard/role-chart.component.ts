
import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-role-chart',
  standalone: true,
  template: '<canvas #chart></canvas>'
})
export class RoleChartComponent implements AfterViewInit {

  @ViewChild('chart')
  chartRef!: ElementRef;

  chart: any;

  constructor(private userService: UserService) {}

  async ngAfterViewInit() {

    const chartModule = await import('chart.js/auto');
    const Chart = chartModule.default;

    this.userService.users$.subscribe(users => {

      const data = [
        users.filter(x => x.role === 'Admin').length,
        users.filter(x => x.role === 'Editor').length,
        users.filter(x => x.role === 'Viewer').length
      ];

      if (this.chart) {
        this.chart.data.datasets[0].data = data;
        this.chart.update();
        return;
      }

      this.chart = new Chart(this.chartRef.nativeElement, {
        type: 'pie',
        data: {
          labels: ['Admin', 'Editor', 'Viewer'],
          datasets: [
            {
              data
            }
          ]
        }
      });
    });
  }
}
