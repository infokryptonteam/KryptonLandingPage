import {
  AfterViewInit,
  Component,
  HostListener,
  OnDestroy,
  signal,
} from '@angular/core';

interface Service {
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

interface Stat {
  value: string;
  label: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly mobileMenuOpen = signal(false);
  protected readonly navScrolled = signal(false);
  protected readonly currentYear = new Date().getFullYear();

  private observer?: IntersectionObserver;

  protected readonly navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  protected readonly stats: Stat[] = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'Happy Clients' },
    { value: '9', label: 'Core Services' },
    { value: '24/7', label: 'Support Available' },
  ];

  protected readonly services: Service[] = [
    {
      title: 'Web Development & Landing Pages',
      description:
        'High-performance websites and conversion-focused landing pages built with modern frameworks, optimized for speed and SEO.',
      icon: 'web',
      tags: ['React', 'Angular', 'Next.js', 'Responsive'],
    },
    {
      title: 'App Development',
      description:
        'Native and cross-platform mobile applications with intuitive interfaces, robust backends, and seamless user experiences.',
      icon: 'app',
      tags: ['iOS', 'Android', 'Flutter', 'React Native'],
    },
    {
      title: 'AI Voice Agent',
      description:
        'Intelligent voice assistants powered by AI that handle customer support, bookings, and conversations around the clock.',
      icon: 'ai',
      tags: ['NLP', 'Automation', '24/7', 'Smart Routing'],
    },
    {
      title: 'UI/UX Design',
      description:
        'User-centered design that blends aesthetics with usability — wireframes, prototypes, and pixel-perfect interfaces.',
      icon: 'design',
      tags: ['Figma', 'Prototyping', 'User Research', 'Design Systems'],
    },
    {
      title: 'Logo Design',
      description:
        'Memorable brand identities and logos that capture your essence and stand out across every platform and medium.',
      icon: 'logo',
      tags: ['Branding', 'Vector', 'Guidelines', 'Variations'],
    },
    {
      title: 'Resume & Script Writing',
      description:
        'Professionally crafted resumes, cover letters, and scripts that tell your story compellingly and land opportunities.',
      icon: 'writing',
      tags: ['ATS-Friendly', 'Creative', 'Professional', 'Tailored'],
    },
    {
      title: 'Video Editing',
      description:
        'Polished video content with smooth transitions, color grading, motion graphics, and sound design for any platform.',
      icon: 'video',
      tags: ['Premiere', 'After Effects', 'Reels', 'YouTube'],
    },
    {
      title: 'Poster Creation',
      description:
        'Eye-catching posters and promotional graphics designed to grab attention for events, campaigns, and social media.',
      icon: 'poster',
      tags: ['Print', 'Digital', 'Social Media', 'Events'],
    },
    {
      title: 'Tech Consultation',
      description:
        'Expert guidance on technology strategy, architecture decisions, stack selection, and digital transformation roadmaps.',
      icon: 'consult',
      tags: ['Strategy', 'Architecture', 'Audits', 'Roadmaps'],
    },
  ];

  protected readonly processSteps: ProcessStep[] = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We learn about your goals, audience, and vision to define the perfect solution.',
    },
    {
      step: '02',
      title: 'Strategy & Design',
      description: 'We craft a tailored plan with wireframes, prototypes, and a clear project roadmap.',
    },
    {
      step: '03',
      title: 'Development',
      description: 'Our team builds your project with clean code, regular updates, and rigorous testing.',
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'We deploy, optimize, and provide ongoing support to ensure long-term success.',
    },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.navScrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
      this.observer?.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
