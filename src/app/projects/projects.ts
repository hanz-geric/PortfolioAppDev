import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects {

firstGrading = [
  { 
    title: 'Lab 1: Personal Information', 
    url: 'https://hanz-geric.github.io/FG1/',
    description: "A simple Angular project demonstrating interpolation. Displays my personal details, educational background, skills, and awards using dynamic text rendering within HTML."
  },
  { 
    title: 'Lab 2: Order Card', 
    url: 'https://hanz-geric.github.io/FG2/',
    description: "Practiced Angular’s data binding by creating an interactive order card. Users can input order details, update values, and immediately see dynamic changes on the interface."
  },
  { 
    title: 'Lab 3, 4, 5', 
    url: 'https://hanz-geric.github.io/AppDev/home',
    description: "A multi-page Angular application using routing and generated components. Includes a Home, About, and Contact page with structured personal information, hobbies, and personality details."
  },
  { 
    title: 'Lab 6: E Commerce Website', 
    url: 'https://hanz-geric.github.io/FG6/home',
    description: "Applied Angular fundamentals to build a basic e-commerce UI prototype with product listings and navigation, serving as a foundation for more functional online stores."
  },
  { 
    title: 'FG Exam: E Commerce Website', 
    url: 'https://hanz-geric.github.io/HanzPuguon_APPDEV1_FG/product-list',
    description: "Developed a functional e-commerce system featuring product display, Add to Cart, and a checkout simulation. Demonstrates state handling and component interaction."
  }
];

midterms = [
  { 
    title: 'Lab 2: Task Manager', 
    url: 'https://hanz-geric.github.io/TaskManager/',
    description: "Built a basic task manager allowing users to add tasks, mark them as completed, and automatically compute the total number of tasks."
  },
  { 
    title: 'Lab 3: Task Manager v2.0', 
    url: 'https://hanz-geric.github.io/TaskService2/',
    description: "Enhanced task manager with delete functionality and automatic tracking of completed vs. remaining tasks."
  },
  { 
    title: 'Lab 4: Task Manager v3.0', 
    url: 'https://hanz-geric.github.io/TaskManager03/',
    description: "Added task filtering features to show All, Active, or Completed tasks, improving usability and task organization."
  },
  { 
    title: 'MT Exam: Real Time Weather Forecast', 
    url: 'https://hanz-geric.github.io/puguon_MT/home',
    description: "Created a real-time weather app using an external API. Displays current weather, location data, and allows saving selected weather information."
  }
];

finals = [
  { 
    title: 'Lab 1: Student Management w/ Firebase', 
    url: 'https://hanz-geric.github.io/FN1/',
    description: "A basic CRUD app connected to Firebase Firestore. Users can add, update, and remove student records in real time. Very minimal UI but functional backend integration."
  },
  { 
    title: 'Lab 2: Clinic Records', 
    url: 'https://hanz-geric.github.io/FN2/daily-service',
    description: "A medical records management system for storing patient visits, diagnoses, treatments, and physician notes. Built with Firebase for real-time syncing."
  },
  { 
    title: 'Lab 3: Disaster Response System', 
    url: 'https://hanz-geric.github.io/FN3/relief-distribution',
    description: "A modular Angular-Firebase system handling Relief Distribution, Incident Reports, and Evacuation Centers. Includes full CRUD and real-time Firebase updates."
  }
];

  openProject(url: string) {
    window.open(url, '_blank');
  }
}
