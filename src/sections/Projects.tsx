import FadeIn from '../components/FadeIn'
import TiltCard from '../components/TiltCard'
import { useEffect, useState } from 'react'

import project1 from '../assets/projects/project1.png'
import project2 from '../assets/projects/project2.png'
import project3 from '../assets/projects/project3.png'
import project4 from '../assets/projects/project4.png'
import project5 from '../assets/projects/project5.png'
import project6 from '../assets/projects/project6.png'
import project7 from '../assets/projects/project7.png'
import project8 from '../assets/projects/project8.png'
import project9 from '../assets/projects/project9.png'
import project10 from '../assets/projects/project10.png'
import project11 from '../assets/projects/project11.png'
import project12 from '../assets/projects/project12.png'
import project13 from '../assets/projects/project13.png'
import project14 from '../assets/projects/project14.png'
import project15 from '../assets/projects/project15.png'
import project16 from '../assets/projects/project16.png'
import project17 from '../assets/projects/project17.png'
import project18 from '../assets/projects/project18.png'
import project19 from '../assets/projects/project19.png'
import project20 from '../assets/projects/project20.png'
import project21 from '../assets/projects/project21.png'
import project22 from '../assets/projects/project22.png'
import project23 from '../assets/projects/project23.png'
import project24 from '../assets/projects/project24.png'
import project25 from '../assets/projects/project25.png'
import project26 from '../assets/projects/project26.png'
import project27 from '../assets/projects/project27.png'
import project28 from '../assets/projects/project28.png'
import project29 from '../assets/projects/project29.png'
import project30 from '../assets/projects/project30.png'
import project31 from '../assets/projects/project31.png'
import project32 from '../assets/projects/project32.png'
import project33 from '../assets/projects/project33.png'
import project34 from '../assets/projects/project34.png'
import project35 from '../assets/projects/project35.png'
import project36 from '../assets/projects/project36.png'
import project37 from '../assets/projects/project37.png'
import project38 from '../assets/projects/project38.png'
import project39 from '../assets/projects/project39.png'
import project40 from '../assets/projects/project40.png'
type Project = {
  title: string
  image?: string
  description: string
  github: string
  demo?: string
}

const projects: Project[] = [

   {
    title: 'Golf Parser',

    image: project34,

    description:
      'Full-stack Golf tournament leaderboard importer and calculation workspace. Backend: ASP.NET Core 8 Web API, EF Core, SQL Server. Parsing: HttpClient + AngleSharp; Playwright-ready source adapter boundary. Frontend: React + TypeScript + Vite. \n Login: Karlos \n Password: Karlos12345#',

    github:
      'https://github.com/KarlosHakobyan/GolfParser',

    demo:
      'https://golfparser.pages.dev/',
  },


 {
    title: 'NutriLife',

    image: project35,

    description:
      'NutriLife is a nutrition and healthy-lifestyle web application built with a React + TypeScript frontend and an ASP.NET Core Web API backend. It brings together nutrition calculations, healthy recipes, personal profile management, weight tracking, and role-based content administration.',

    github:
      'https://github.com/KarlosHakobyan/NutriLife',

    demo:
      'https://karloshakobyan.github.io/NutriLife/',
  },

  {
    title: 'Smart Home Automation System',

    image: project9,

    description:
      'Full-stack smart home management system with device, room and home management, REST API integration and database persistence.',

    github:
      'https://github.com/KarlosHakobyan/Smart_Home_Project',

    demo:
      'https://karloshakobyan.github.io/Smart_Home_Project/',
  },

  {
    title: 'Social Recommender',

    description:
      'Graph-based social recommendation system developed in Java. Models users and relationships as a graph and uses BFS traversal to discover connections and generate social recommendations.',

    image: project1,

    github:
      'https://github.com/KarlosHakobyan/SocialRecommender',

    demo:
      'https://karloshakobyan.github.io/SocialRecommender/web',
  },


   {
    title: 'NexusManagement',

    image: project36,

    description:
      'NexusManagement is a multi-layer task and project management platform built with .NET 8, ASP.NET Core Web API, Blazor WebAssembly, Entity Framework Core, SQL Server, ASP.NET Core Identity, JWT Authentication, and SignalR. The application provides a centralized workspace for managing projects, assigning tasks, tracking progress, collaborating with team members, and controlling user access through role-based permissions.',

    github:
      'https://github.com/KarlosHakobyan/NexusManagement',

    demo:
      'https://karloshakobyan.github.io/NexusManagement/',
  },


{
    title: 'StockPilot',

    image: project37,

    description:
      'StockPilot is an offline-first Windows desktop inventory management application built with C# 14, .NET 10, WPF, MVVM, Entity Framework Core, and SQL Server. It provides a local workspace for managing a product catalog, monitoring inventory indicators, reviewing reference data, and archiving/restoring products.',

    github:
      'https://github.com/KarlosHakobyan/StockPilot',

    demo:
      'https://karloshakobyan.github.io/StockPilot/',
  },

  {
    title: 'Restaurant Reservation System',

    image: project8,

    description:
      'Backend restaurant reservation system with REST API and relational database architecture. Includes reservation management, stored procedures, transactions, database triggers, indexing and protection against overlapping reservations.',

    github:
      'https://github.com/KarlosHakobyan/Restaurant_Reservation_System',

    demo:
      'https://karloshakobyan.github.io/Restaurant_Reservation_System/',
  },

  {
    title: 'Asp.Net Practice',

    image: project38,

    description:
      'A multi-layered ASP.NET Core application built to practice backend development, RESTful APIs, authentication, authorization, and software architecture using C# and .NET 8.  AspNet Practice is a web application that combines ASP.NET Core MVC and Web API in a unified hosting environment.  The project follows a layered architecture to separate presentation, business logic, data access, and domain responsibilities. It also demonstrates JWT-based authentication, role-based authorization, and Entity Framework Core integration with Microsoft SQL Server.',

    github:
      'https://github.com/KarlosHakobyan/AspNet_Practice',

    demo:
      'https://karloshakobyan.github.io/AspNet_Practice/',
  },


  {
    title: 'Smart Terminal',

    image: project39,

    description:
      'A lightweight C#/.NET 8 console application for managing users and tasks. The project demonstrates object-oriented programming, service-oriented design, dependency injection, asynchronous operations, LINQ queries, input validation, and JSON-based local persistence.',

    github:
      'https://github.com/KarlosHakobyan/SmartTerminal',

    demo:
      'https://karloshakobyan.github.io/SmartTerminal/',
  },


  {
    title: 'Commerce Sphere',

    image: project40,

    description:
      'CommerceSphere is a portfolio e-commerce backend built with C# 14, .NET 10, ASP.NET Core Minimal APIs, Entity Framework Core 10, SQL Server and YARP. The solution is organized as independently runnable services behind a reverse-proxy API Gateway.Project status: Working development foundation. Identity/JWT authentication, role-aware Catalog access, order checkout and a simulated payment flow are implemented. Inventory and Notifications currently expose basic CRUD-style APIs. RabbitMQ/Redis infrastructure and a target event-driven architecture are present in the repository, but the current service code does not yet implement the complete asynchronous workflow.',

    github:
      'https://github.com/KarlosHakobyan/CommerceSphere',

    demo:
      'https://karloshakobyan.github.io/CommerceSphere/',
  },


  {
    title: 'IT Faculty Page on the NPUA Website',

    image: project4,

    description:
      'Multi-page educational website developed with HTML, CSS and JavaScript. Includes dedicated pages for Information Systems and Artificial Intelligence systems with custom styling, navigation and visual assets.',

    github:
      'https://github.com/KarlosHakobyan/NPUA_WebPage',
    
    demo:
      'https://karloshakobyan.github.io/NPUA_WebPage/Politex',
  },

{
    title: 'E-Library',

    image: project18,

    description:
      'A console-based Electronic Library Management System developed in C# as a practical project to master Object-Oriented Programming (OOP) principles.',

    github:
      'https://github.com/KarlosHakobyan/E_Library',
    demo:
      'https://karloshakobyan.github.io/E_Library/',
  },

{
    title: 'Exceptions Practice',

    image: project19,

    description:
      'A console application demonstrating custom exceptions, business logic validation, and robust error handling using try-catch-finally blocks in C#.This project simulates a simplified bank transfer system where users can withdraw, deposit, and transfer funds between bank accounts. It highlights best practices for exception handling in object-oriented programming.',

    github:
      'https://github.com/KarlosHakobyan/Exceptions_Practice',
    demo:
      'https://karloshakobyan.github.io/Exceptions_Practice/',
  },

{
    title: 'Collections Practice',

    image: project20,

    description:
      'A comprehensive C# practice repository demonstrating the implementation and usage of core .NET fundamentals, generic collections, standard interfaces (IEnumerable, IComparable, ICloneable), custom dictionary structures, and linear collections (Queue and Stack).',

    github:
      'https://github.com/KarlosHakobyan/Collections_Practice',
    demo:
      'https://karloshakobyan.github.io/Collections_Practice/',
  },

  {
    title: 'Delegates Practice',

    image: project21,

    description:
      'Console application demonstrating the core concepts of delegates, multicast delegates, and built-in generic delegate types (Action and Func) in C#.',

    github:
      'https://github.com/KarlosHakobyan/Delegates_Practice',
    demo:
      'https://karloshakobyan.github.io/Delegates_Practice/',
  },

  {
    title: 'Streams Practice',

    image: project22,

    description:
      'A simple C# console application demonstrating fundamental concepts of working with files, StreamWriter, FileStream, and StreamReader in .NET.',

    github:
      'https://github.com/KarlosHakobyan/Streams_Practice',
    demo:
      'https://karloshakobyan.github.io/Streams_Practice/',
  },


  {
    title: 'Dependency Injection Practice',

    image: project23,

    description:
      'This project demonstrates the fundamentals of Dependency Injection (DI) in C# using the built-in Microsoft.Extensions.DependencyInjection library. The application simulates an order payment process and allows users to choose between different payment methods. Dependencies are registered in the DI container and injected into services through constructors.',

    github:
      'https://github.com/KarlosHakobyan/DependencyInjections_Practice',
    demo:
      'https://karloshakobyan.github.io/DependencyInjections_Practice/',
  },


  {
    title: 'LINQ Practice',

    image: project24,

    description:
      'A practical C# project focused on learning and practicing LINQ (Language Integrated Query), lambda expressions, and collection manipulation. This project contains hands-on exercises for working with collections of objects using LINQ. It uses a student management scenario to demonstrate filtering, sorting, projection, aggregation, grouping, and querying data. The goal is to understand how to write clean, readable, and efficient C# code using LINQ.',

    github:
      'https://github.com/KarlosHakobyan/LINQ_Practice',
    demo:
      'https://karloshakobyan.github.io/LINQ_Practice/',
  },

   {
    title: 'File Practice',

    image: project25,

    description:
      'This project demonstrates how to work with files in C#, including creating, reading, writing, copying, moving, deleting files, and retrieving file information.',

    github:
      'https://github.com/KarlosHakobyan/File_Practice',
    demo:
      'https://karloshakobyan.github.io/File_Practice/',
  },

   {
    title: 'Serializers Practice',

    image: project26,

    description:
      'A C# console application that demonstrates JSON and XML serialization and deserialization using reusable helper classes. Collects student information from console input. Saves a Student object as either JSON or XML. Loads the saved data back into a Student object. Provides reusable generic helper methods for serialization and deserialization. Supports synchronous file operations and asynchronous file operations in the helper classes. Formats JSON output for readability and XML output with indentation.',

    github:
      'https://github.com/KarlosHakobyan/Serializers_Practice',
    demo:
      'https://karloshakobyan.github.io/Serializers_Practice/',
  },

{
    title: 'Parallel Practice',

    image: project27,

    description:
      'A C# console application demonstrating asynchronous programming, parallel execution, and multithreading using Task, async/await, and the Parallel class.',

    github:
      'https://github.com/KarlosHakobyan/ParallelProgramming_Practice',
    demo:
      'https://karloshakobyan.github.io/ParallelProgramming_Practice/',
  },

{
    title: 'Sorting Algorithms Practice',

    image: project28,

    description:
      'A C# console application that demonstrates and visualizes six popular sorting algorithms. Each algorithm sorts a randomly generated array and displays the sorting process step by step directly in the console.',

    github:
      'https://github.com/KarlosHakobyan/SortingAlgorithms_Practice',
    demo:
      'https://karloshakobyan.github.io/SortingAlgorithms_Practice/',
  },

  {
  title: 'Red-Black Tree Visualizer',

  image: project11,

  description:
    'An interactive, high-performance web application for visualizing the step-by-step construction, balancing, and restructuring of Red-Black Trees. Built with pure vanilla HTML, CSS, JavaScript, and SVG rendering.',

  github:
    'https://github.com/KarlosHakobyan/Red_and_Black',

  demo: 'https://karloshakobyan.github.io/Red_and_Black/',
  },

  {
  title: 'Bubble Sort Visualizer',

  image: project12,

  description:
    'A lightweight web app built to visualize the Bubble Sort algorithm step-by-step in real time. Built with pure vanilla HTML, CSS and JavaScript.',

  github:
    'https://github.com/KarlosHakobyan/Bubble_Sort_Visualizer',

  demo: 'https://karloshakobyan.github.io/Bubble_Sort_Visualizer/',
  },

  {
  title: 'Selection Sort Visualizer',

  image: project13,

  description:
    'An interactive, web-based tool designed to visualize the Selection Sort algorithm step-by-step in real time. This project helps developers and computer science students visually understand how element comparisons and swaps occur during the sorting process.',

  github:
    'https://github.com/KarlosHakobyan/Selection_Sort_Visualizer',

  demo: 'https://karloshakobyan.github.io/Selection_Sort_Visualizer/',
  },

  {
  title: 'Heap Sort Visualizer',

  image: project14,

  description:
    'An interactive, feature-rich web application designed to visualize and explore the Heap Sort algorithm in real time. Built with vanilla JavaScript, HTML5, and modern CSS, it features a sleek glassmorphism UI with dark/light mode support, custom dataset importing, heapify and swap step tracking, a real-time zoom mode, and a sorted sequence preview.',

  github:
    'https://github.com/KarlosHakobyan/Heap_Sort_Visualizer',

  demo: 'https://karloshakobyan.github.io/Heap_Sort_Visualizer/',
  },

  {
  title: 'Insertion Sort Visualizer',

  image: project15,

  description:
    'An interactive web application designed to visualize and explore the Insertion Sort algorithm in real time. Built with vanilla JavaScript, HTML5, and modern CSS, it features a sleek UI with dark/light mode support, custom dataset importing, step-by-step sorting tracking, and an innovative zoom mode for large arrays.',

  github:
    'https://github.com/KarlosHakobyan/Insertion_Sort_Visualizer',

  demo: 'https://karloshakobyan.github.io/Insertion_Sort_Visualizer/',
  },

  {
  title: 'Quick Sort Visualizer',

  image: project16,

  description:
    'An interactive web application designed to visualize and explore the Quick Sort algorithm in real time. Built with vanilla JavaScript, HTML5, and modern CSS, it features a sleek glassmorphism UI with dark/light mode support, custom dataset importing, pivot tracking, step-by-step sorting, and an innovative zoom mode for large arrays',

  github:
    'https://github.com/KarlosHakobyan/Quick_Sort_Visualizer',

  demo: 'https://karloshakobyan.github.io/Quick_Sort_Visualizer/',
  },

  {
  title: 'Merge Sort Visualizer',

  image: project17,

  description:
    'An interactive web application designed to visualize and explore the Merge Sort algorithm in real time. Built with vanilla JavaScript, HTML5, and modern CSS, it features a sleek glassmorphism UI with dark/light mode support, custom dataset importing, divide-and-conquer step tracking, a real-time zoom mode, and a sorted sequence preview.',

  github:
    'https://github.com/KarlosHakobyan/Merge_Sort_Visualizer',

  demo: 'https://karloshakobyan.github.io/Merge_Sort_Visualizer/',
  },

  {
    title: 'ProBet Analyzer & Odds Calculator',

    image: project29,

    description:
      'A high-performance, client-side web application designed for sports bettors and analysts to calculate bookmaker margins, convert odds formats, and evaluate mathematical probabilities in real-time. Built with pure HTML5, modern CSS3, and vanilla JavaScript.',

    github:
      'https://github.com/KarlosHakobyan/BettingCalculator',
    demo:
      'https://karloshakobyan.github.io/BettingCalculator/',
  },


 {
    title: 'Probability & Expected Value (EV) Simulator',

    image: project30,

    description:
      'Interactive Monte Carlo simulator and Expected Value (EV) calculator for modeling probabilistic outcomes (p_i,x_i), variance/standard deviation, bankroll trajectories, and Theory vs. Practice convergence over distance.Built with vanilla HTML5, CSS3, JavaScript (ES6+), and Chart.js with zero build steps or external dependencies required.',

    github:
      'https://github.com/KarlosHakobyan/PEV_Simulator',
    demo:
      'https://karloshakobyan.github.io/PEV_Simulator/',
  },

{
    title: 'Compound Interest & DCA Calculator',

    image: project31,

    description:
      'An interactive web dashboard for modeling Compound Interest, Dollar-Cost Averaging (DCA), Average Buy Price, and multi-year portfolio growth. Built with plain HTML5, CSS3, JavaScript (ES6+), and Chart.js with zero build steps or server dependencies.',

    github:
      'https://github.com/KarlosHakobyan/DCA_Calculator',
    demo:
      'https://karloshakobyan.github.io/DCA_Calculator/',
  },

{
    title: 'Unit Economics & Break-even Dashboard (CAC / LTV / Break-even)',

    image: project32,

    description:
      'Interactive web-based calculator and analytics dashboard for modeling Unit Economics, Customer Acquisition Cost (CAC), Lifetime Value (LTV), and Break-even Point (BEP) in real time. Built with vanilla HTML5, CSS3, JavaScript (ES6+), and Chart.js with zero build steps required.',

    github:
      'https://github.com/KarlosHakobyan/Unit_Economy_Dashboard',
    demo:
      'https://karloshakobyan.github.io/Unit_Economy_Dashboard/',
  },

{
    title: 'PESTLE Calculator',

    image: project33,

    description:
      'A web application for strategic macro-environment analysis using the PESTLE framework (Political, Economic, Social, Technological, Legal, Environmental), featuring weighted scoring, interactive HTML5 Canvas charts, multi-language support (RU / EN / HY), light and dark themes, and report exports.',

    github:
      'https://github.com/KarlosHakobyan/PESTLE_Calculator',
    demo:
      'https://karloshakobyan.github.io/PESTLE_Calculator/',
  },

  {
    title: 'Coin Casino',

    image: project2,

    description:
      'Real-time multiplayer 3D coin-toss game with interactive coin animations, live betting feeds, dynamic wager and multiplier calculations, and responsive gameplay UI.',

    github:
      'https://github.com/KarlosHakobyan/NPUA_WebPage',
      demo: 'https://karloshakobyan.github.io/Coin_Game/',
  },

  {
  title: 'Slot Machine',

  image: project5,

  description:
    'Feature-rich browser slot machine built with pure JavaScript and HTML5 Canvas. Includes realistic reel physics, five paylines, auto-spin, dynamic chip betting, Web Audio API sound effects and a risk-based card gamble mini-game.',

  github:
    'https://github.com/KarlosHakobyan/Slot_Machine',

  demo: 'https://karloshakobyan.github.io/Slot_Machine/',
  },

  {
  title: 'Shell Game',

  image: project10,

  description:
    'A classic 1990s-style street shell game built with pure HTML5, CSS3, and JavaScript. Track the red ball hidden under moving brass cups, place your bets, and test your speed and focus!',

  github:
    'https://github.com/KarlosHakobyan/Street_Shell_Game',

  demo: 'https://karloshakobyan.github.io/Street_Shell_Game/',
  },

  {
  title: 'Dendy Tankz - Survival Mode',

  image: project3,

  description:
    'Retro 2D browser-based tank game inspired by classic NES Battle City. Features five unique stages, survival gameplay with timed enemy waves, custom physics, pause system and an interactive HUD built with HTML5 Canvas and JavaScript.',

  github:
    'https://github.com/KarlosHakobyan/TankZ_Game',

  demo: 'https://karloshakobyan.github.io/TankZ_Game/',
  },

  {
  title: 'Super Mario Game',

  image: project6,

  description:
    'Classic 2D side-scrolling platformer built with Vanilla JavaScript and HTML5 Canvas. Features physics and collision detection, power-ups, enemy interactions, sprint stamina, distance tracking, pause, game-over and victory states.',

  github:
    'https://github.com/KarlosHakobyan/Super_Mario_Game',

  demo: 'https://karloshakobyan.github.io/Super_Mario_Game/',
  },

  {
  title: 'Snake Game',

  description:
    'Classic browser-based Snake game built with HTML, CSS and JavaScript. Features real-time movement, food collection, snake growth, score tracking and collision detection with an interactive game interface.',

  image: project7,  

  github:
    'https://github.com/KarlosHakobyan/Snake_Game',

  demo: 'https://karloshakobyan.github.io/Snake_Game/',
  },

  {
    title: 'Smart Parking System',

    description:
      'C# desktop application for a smart parking system built with .NET and Windows Forms. Includes a graphical user interface, application configuration and a dedicated Windows installer project.',

    github:
      'https://github.com/KarlosHakobyan/SmartParking',

    demo: 
      'https://karloshakobyan.github.io/SmartParking/',
  },

  {
    title: 'University Program',

    description:
      'Multi-project .NET application built with a layered architecture. The solution includes ASP.NET Core API, business logic, data and domain layers, MVC and Blazor applications, console tools and dedicated test projects.',

    github:
      'https://github.com/KarlosHakobyan/UniversityProgram.Api',

    demo:
      'https://karloshakobyan.github.io/UniversityProgram.Api/',
  },

]

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const closeModal = () => {
    setSelectedProject(null)
  }

  useEffect(() => {
    if (!selectedProject) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  return (
    <section id="projects">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">
            Projects
          </h2>

          <div className="projects-grid">
            {projects.map((project) => (
              <TiltCard key={project.title}>
                <div className="project-card">
                  {project.image && (
                    <div
                      className="project-image-wrapper"
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          setSelectedProject(project)
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${project.title} image`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-image"
                      />

                      <div className="project-image-hint">
                        <span>View image</span>
                      </div>
                    </div>
                  )}

                  <h3>
                    {project.title}
                  </h3>

                  <p>
                    {project.description}
                  </p>

                  <div className="project-buttons">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <button className="primary-btn">
                        GitHub
                      </button>
                    </a>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <button className="primary-btn">
                          Live Demo
                        </button>
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          {selectedProject?.image && (
            <div
              className="certificate-modal-overlay"
              onClick={closeModal}
              role="presentation"
            >
              <div
                className="certificate-modal project-preview-modal"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedProject.title} image preview`}
              >
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="certificate-modal-image"
                />

                <h3>{selectedProject.title}</h3>

                <button
                  type="button"
                  className="primary-btn project-preview-close"
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  )
}

export default Projects
